<?php

namespace App\Http\Controllers;

use App\Support\Access;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

/** Pengaturan hak akses. Hanya Owner yang boleh melihat dan mengubahnya. */
class AccessController extends Controller
{
    public function show(Request $request)
    {
        $this->authorizeOwner($request);

        return response()->json(['pages' => Access::PAGES, 'roles' => Access::ROLES, 'matrix' => Access::matrix()]);
    }

    public function update(Request $request)
    {
        $this->authorizeOwner($request);
        $levels = array_keys(Access::LEVELS);
        $rules = ['matrix' => ['required', 'array']];
        foreach (Access::ROLES as $role) {
            if ($role === 'owner') {
                continue;
            }
            $rules["matrix.$role"] = ['required', 'array', 'size:'.count(Access::PAGES)];
            foreach (array_keys(Access::PAGES) as $page) {
                $rules["matrix.$role.$page"] = ['required', Rule::in($levels)];
            }
        }
        $data = $request->validate($rules);

        $matrix = array_intersect_key($data['matrix'], array_flip(Access::ROLES));
        foreach ($matrix as $role => $pages) {
            $matrix[$role] = array_intersect_key($pages, Access::PAGES);
        }
        Access::save($matrix);

        return response()->json(['matrix' => Access::matrix()]);
    }

    private function authorizeOwner(Request $request): void
    {
        abort_unless($request->user()?->crm_id, 401);
        abort_unless($request->user()->role === 'owner', 403, 'Hanya Owner yang boleh mengatur hak akses.');
    }
}
