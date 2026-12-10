<?php

namespace App\Http\Controllers;

use App\Models\CrmOrder;
use Illuminate\Http\Request;

class OrderPageController extends Controller
{
    public function __invoke(Request $request)
    {
        $user = $request->user();
        abort_unless($user?->crm_id && in_array($user->role, ['owner', 'admin', 'sales'], true), 403);

        $filters = $request->validate([
            'status' => ['nullable', 'in:semua,baru,disetujui,surat_jalan,dikirim,selesai'],
            'page' => ['sometimes', 'integer', 'min:1'],
        ]);

        $query = CrmOrder::query()
            ->select(CrmOrder::COLUMNS)
            ->with(['items' => fn ($items) => $items->select('order_id', 'position', 'brand', 'q', 'h')])
            ->orderByDesc('tgl')->orderByDesc('no');
        if ($user->role === 'sales') {
            $query->where('sales', $user->crm_id);
        }
        if (($filters['status'] ?? 'semua') !== 'semua') {
            $query->where('status', $filters['status']);
        }

        $page = $query->paginate(20, page: $filters['page'] ?? 1);
        $page->getCollection()->transform(fn (CrmOrder $order) => $order->toRecord(false));

        return response()->json($page);
    }
}
