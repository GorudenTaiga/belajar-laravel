<?php

namespace App\Http\Controllers;

use App\Models\DashboardGrafik;
use App\Models\User;
use Date;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use App\Models\Role as RoleModel;

use Illuminate\Validation\ValidationException;

class AdminUserController extends Controller
{
    public function __construct()
    {
        // $this->middleware('permission:view-users');
    }


    public function index(Request $request)
    {
        return Inertia::render('User/Index', [
            'usersList' => User::query()
                ->with(['roles', 'permissions'])
                ->latest()
                ->paginate($request->input('per_page', 10)),
            'roles' => [
                'data' => Role::select(['id', 'name'])->get()
            ]
        ]);
    }

    public function create()
    {
        return Inertia::render('User/PageCreate', ['aksi' => 'tambah', 'roleList' => RoleModel::query()->orderBy('created_at', 'desc')->get()]);
    }


    // public function store(Request $request)
    // {
    //     $validatedData = $request->validate([
    //         'name' => ['required', 'string', 'max:255'],
    //         'email' => ['required', 'email', 'unique:users'],
    //         'password' => ['required', 'string', 'min:8', 'confirmed'],
    //         'role' => ['nullable', 'exists:roles,id'],
    //         'force_password_change' => ['boolean'],
    //     ]);

    //     $user = User::create($validatedData);

    //     $user->assignRole($request->role);

    //      // Jika ini request dari Inertia, return kosong (204)
    //         if ($request->header('X-Inertia')) {
    //             return response()->noContent(); // ✅ success tanpa HTML
    //         }

    //     // return Inertia::render('../../../resources/js/pages/User/Index.tsx', [
    //     //     'userList' => User::all()
    //     // ]);

    //     // return redirect()->route('users')->with('success', 'Product created successfully.');

    //     return redirect()->back()->with('success', 'New user account created successfully.');

    //     // return Inertia::location(route('users'));

    // }

    public function store(Request $request)
    {
        try {
            // Validasi tetap di sini. Jika gagal, ValidationException dilempar dan Inertia akan menanganinya.
            $validatedData = $request->validate([
                'name' => ['required', 'string', 'max:255'],
                'email' => ['required', 'email', 'unique:users,email'], // Pastikan rule 'unique' benar
                'password' => ['required', 'string', 'min:8', 'confirmed'],
                'role' => ['nullable', 'exists:roles,id'],
                'force_password_change' => ['boolean'],
            ]);

            $user = User::create($validatedData);
            if ($user) {
                if ($dashboard = DashboardGrafik::where('created_at', Date::now()->toISOString())) {
                    $dashboard->update([
                        'count' => $user->count()
                    ]);
                } else {
                    DashboardGrafik::create([
                        'count' => $user->count()
                    ]);
                }
            }

            // Pastikan role di-assign hanya jika ada dan valid
            if ($request->has('role') && !is_null($request->role)) {
                $role = Role::find($request->role);
                if ($role) {
                    $user->assignRole($role);
                }
            }

            // ⭐ PENTING: Redirect ke rute daftar user setelah sukses
            return redirect()->route('users')->with('success', 'User baru berhasil ditambahkan.');

        } catch (ValidationException $e) {
            // Inertia secara otomatis menangani ValidationException.
            // Anda tidak perlu melakukan apa-apa di sini kecuali Anda ingin log atau custom handling.

            throw $e; // Re-throw agar Inertia bisa mencegatnya

            // return redirect()->route('createUser')->with('error', 'Error saat menyimpan userzzzz: ' . $e->getMessage());
            // return back()->with('error', 'Terjadi kesalahan saat menambahkan user: ' . $e->getMessage());

        } catch (\Exception $e) {
            // Tangani error umum (misalnya masalah database, atau error lain yang tidak terkait validasi)
            \Log::error('Error saat menyimpan user: ' . $e->getMessage()); // Log error untuk debugging

            return back()->with('error', 'Terjadi kesalahan saat menambahkan user: ' . $e->getMessage());

            // Kembali ke halaman sebelumnya dengan error flash message
            // return back()->with('error', 'Terjadi kesalahan saat menambahkan user: ' . $e->getMessage());

            // Atau jika Anda ingin error ini muncul di error bag (misalnya field 'general'):
            // return back()->withErrors(['general' => 'Terjadi kesalahan sistem. Silakan coba lagi.']);
        }
    }


    public function edit($id)
    {
        // $this->authorize('edit-users');

        $user = User::findOrFail($id);

        return Inertia::render('User/PageCreate', [
            'aksi' => 'edit',
            'user' => $user
        ]);
    }


    public function update(Request $request, $id)
    {
        // $this->authorize('edit-users');

        $user = User::findOrFail($id);

        // Protect superuser from account status and role changes
        if ($user->isSuperUser()) {
            $currentRoleId = $user->roles->first()?->id;
            $isRoleBeingChanged = $request->role != $currentRoleId;

            if ($request->disable_account || $request->force_password_change || $isRoleBeingChanged) {
                return redirect()->back()->with('error', 'Superuser account status and role cannot be modified.');
            }
        }

        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', Rule::unique('users')->ignore($id)],
            'role' => ['nullable', 'exists:roles,id'],
            'permissions' => ['array'],
            'permissions.*' => ['exists:permissions,id'],
            'disable_account' => ['boolean'],
            'force_password_change' => ['boolean'],
        ]);

        if ($request->force_password_change && $request->disable_account) {
            return back()->withErrors(['error' => 'User cannot be both disabled and forced to change password.']);
        }

        $user->update([
            'name' => $request->name,
            'email' => $request->email,
            'force_password_change' => $request->force_password_change,
            'disable_account' => $request->disable_account,
        ]);

        $user->syncRoles([$request->role]);
        $user->syncPermissions($request->permissions);

        // if ($request->header('X-Inertia')) {
        //     // Inertia request: jangan redirect
        //     return response()->noContent(); // atau return inertia response
        // }

        // Jika bukan inertia (e.g. form biasa)
        return redirect()->back()->with('success', 'User updated');
        
        // return redirect()->back()->with('success', 'User updated successfully.');

        // return back()->with('success', 'User updated successfully.');
        // return response()->json(['status' => 'success', 'message' => 'User updated successfully.']);

        // return redirect()->back()->with('success', 'User account updated successfully');
        // return Inertia::render('User/components', [
        //     'usersList' => User::query()
        //         ->with(['roles', 'permissions'])
        //         ->latest()
        //         ->paginate($request->input('per_page', 10)),
        //     'roles' => [
        //         'data' => Role::select(['id', 'name'])->get()
        //     ],   
        //     'status' => 'success',
        //     'message' => 'Data Edited Successfully!'
        // ]);

        // return redirect()->route('Components')
        //                  ->with('success', 'Product created successfully.');

        // return Inertia::location(route('Components'));
    }


    public function destroy($id)
    {
        // $this->authorize('delete-users');

        $user = User::findOrFail($id);

        if (!$user->canBeDeleted()) {
            return redirect()->back()->with('error', 'Superuser cannot be deleted.');
        }

        $user->delete();    

        // return redirect()->route('admin.user.index')->with('success', 'User deleted successfully.');
        return redirect()->route('users')->with('success', 'User berhasil dihapus!');
    }
}