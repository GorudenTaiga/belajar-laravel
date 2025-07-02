<?php

namespace App\Http\Controllers;

use App\Models\Testing;
use App\Http\Requests\StoreTestingRequest;
use App\Http\Requests\UpdateTestingRequest;
use App\Models\User;
use Inertia\Inertia;

class TestingController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('testing', [
            'items' => Testing::all()
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTestingRequest $request)
    {
        if ($request->hasAny('nama')) {
            $testing = Testing::create([
                'nama' => $request->nama
            ]);
            if ($testing) {
                return back();
            }
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Testing $testing)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Testing $testing, $id)
    {
        return Inertia::render('editTesting', [
            'items' => Testing::where('id', $id)->first()
        ]);
        // dd(Testing::where('id', $id)->first());
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTestingRequest $request, $id)
    {
        if ($request->hasAny('nama')) {
            if (Testing::where('id', $id)->update(['nama' => $request->nama])) {
                return redirect()->route('testing');
            }
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Testing $testing, $id)
    {
        if ($testing->where('id', $id)->delete()) {
            return back();
        }
    }
}