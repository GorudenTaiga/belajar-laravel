<?php

namespace App\Http\Controllers;

use App\Models\LoginHistory;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Jenssegers\Agent\Agent;

class AdminLoginHistoryController extends Controller
{
    // public function __construct()
    // {
    //     // $this->middleware('permission:view-login-history');
    // }

    public function index(Request $request)
    {
        // return dd(User::select());

        $loginHistory = LoginHistory::select([
                'id',
                'user_id',
                'user_type',
                'user_agent',
                'login_at',
                'logout_at',
                'login_successful'
            ])
            ->where('user_id', auth()->id())
            ->latest('login_at')
            ->paginate($request->input('per_page', 10))
            ->through(function ($item) {
                $agent = new Agent();
                $agent->setUserAgent($item->user_agent);
                $this->userAgent = $agent->getUserAgent();

                // $item->login_at_diff = $item->login_at?->diffForHumans();
                $item->logout_at_diff = $item->logout_at?->diffForHumans();

                $item->device_info = $agent->device().' '.$agent->platform().'/'.$agent->browser();

                // $item->status = [
                //     'success' => $item->login_successful ?? true,
                // ];
    
                $item->status = $item->login_successful ? 'Success' : 'Failed';

                $item->username = $item->user?->name ?? 'Unknown User';

                return $item;
            })
            ->getCollection();

        return Inertia::render('IndexLoginHistoryPage', [
            'loginHistory' => $loginHistory
        ]);
        // dd($loginHistory);
    }

    public function logout(LoginHistory $loginHistory) {
        if ($loginHistory->user_id != auth()->id()) {
            return abort(403);
        }
        DB::table('sessions')->where('user_id', '=', auth()->id(), 'and', 'user_agent', $loginHistory->user_agent)->delete();
        $loginHistory->update([
            'logout_at' => now()
        ]);

        return back()->with('success','Device berhasil Logout');
    }
    

    public function bulkDestroy(Request $request)
    {
        $request->validate([
            'ids' => ['required', 'array'],
            'ids.*' => ['required', 'exists:login_history,id']
        ]);

        LoginHistory::whereIn('id', $request->ids)->delete();

        return response()->json(['message' => 'Selected records have been deleted']);
    }
}