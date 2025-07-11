<?php

namespace App\Http\Controllers;

use App\Traits\HasProtectedRoles;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;
use Inertia\Inertia;

class AdminRoleController extends Controller
{
    use HasProtectedRoles;


    public function __construct()
    {
        // $this->middleware(['auth', 'permission:manage-roles']);
    }


    public function index()
    {
        $roles = Role::with('permissions')->get()->map(function ($role) {
            $role->is_protected = $this->isProtectedRole($role->name);
            return $role;
        });

        return Inertia::render('Admin/PermissionRole/IndexPermissionRolePage', [
            'roles' => $roles,
            'permissions' => Permission::all()
        ]);
    }


    public function store(Request $request): RedirectResponse
    {
        $validatedData = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'min:3',
                Rule::unique('roles', 'name'),
                'not_in:' . $this->getProtectedRolesForValidation(),
                'regex:/^[a-zA-Z][a-zA-Z0-9\s\_\-]*$/' // Must start with a letter
            ],
            'description' => ['nullable', 'string', 'max:255'],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['exists:permissions,id']
        ]);

        $role = Role::create([
            'name' => $validatedData['name'],
            'description' => $validatedData['description']
        ]);

        if ($request->has('permissions')) {
            $role->syncPermissions($request->permissions);
        }

        return redirect()->route('admin.permission.role.index')->with('success', 'Role created successfully.');
    }

    public function edit($role)
    {
        
        $permissions = Permission::get()->map(function ($permission) {
            return [
                'id' => $permission->id,
                'name' => $permission->name,
                'description' => $permission->description,
                'created_at' => $permission->created_at->diffForHumans(),
                // 'is_protected' => $this->isProtectedPermission($permission->name)
            ];
        });
        // $role = Role::findOrFail($role);

        $idRole = $role;
        $roleDetail = Role::select('id', 'name', 'description', 'created_at')
            ->with([
                'permissions:id,name,description',
                'users' => function ($query) {
                    $query->select('id');
                }
            ])
            ->findOrFail($idRole); // <-- Ganti 'get()' dengan 'findOrFail($id)'

        // Setelah mendapatkan satu objek Role, Anda bisa langsung memetakannya
        $roleDetail = [
            'id' => $roleDetail->id,
            'name' => $roleDetail->name,
            'description' => $roleDetail->description,
            'users_count' => $roleDetail->users->count(),
            'permissions' => $roleDetail->permissions->map(function ($permission) {
                return [
                    'id' => $permission->id,
                    'name' => $permission->name,
                    'description' => $permission->description
                ];
            }),
            'created_at' => $roleDetail->created_at->diffForHumans(),
            'is_protected' => $this->isProtectedRole($roleDetail->name)
        ];

        return Inertia::render('Admin/PermissionRole/FormRole', [
            'permissions' => $permissions,
            'role' => $roleDetail,
            'aksi' => 'edit'
            // 'protectedRoles' => $this->getProtectedRoles(),
            // 'protectedPermissions' => $this->getProtectedPermissions(),
        ]);
    }


    public function update(Request $request, Role $role): RedirectResponse
    {
        if ($this->isProtectedRole($role->name)) {
            return redirect()->route('admin.role.index')
                ->with('error', 'Cannot modify system role: ' . $role->name);
        }

        $validatedData = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                'min:3',
                Rule::unique('roles', 'name')->ignore($role->id),
                'not_in:' . $this->getProtectedRolesForValidation(),
                'regex:/^[a-zA-Z][a-zA-Z0-9\s\_\-]*$/' // Must start with a letter
            ],
            'description' => ['nullable', 'string', 'max:255'],
            'permissions' => ['nullable', 'array'],
            'permissions.*' => ['exists:permissions,id']
        ]);

        $role->update([
            'name' => $validatedData['name'],
            'description' => $validatedData['description']
        ]);

        if ($request->has('permissions')) {
            $role->syncPermissions($request->permissions);
        }

        return redirect()->route('admin.permission.role.index')->with('success', 'Role updated successfully.');
    }


    public function destroy(string $id): RedirectResponse
    {
        $role = Role::findOrFail($id);

        if ($this->isProtectedRole($role->name)) {
            return redirect()->route('admin.permission.role.index')
                ->with('error', 'Cannot delete system role: ' . $role->name);
        }

        $role->delete();

        return redirect()->route('admin.permission.role.index')->with('success', 'Role deleted successfully.');
    }
}
