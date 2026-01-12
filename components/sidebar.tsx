import Link from 'next/link';
import { Home, Users, Building2, Receipt, CreditCard, Wallet, FileText, PieChart, Menu, ShoppingCart, Package, Truck, BookOpen } from 'lucide-react';

export function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-4 flex flex-col">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">FinanceApp</h1>
        <p className="text-slate-400 text-sm">Sistem Keuangan & Akuntansi</p>
      </div>

      <nav className="flex-1 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
              <Home size={20} />
              <span>Dashboard</span>
            </Link>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase mb-2 px-3">Data Master</h3>
            <div className="space-y-1">
              <Link href="/master/products" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <Menu size={18} />
                <span className="text-sm">Produk/Jasa</span>
              </Link>
              <Link href="/master/clients" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <Users size={18} />
                <span className="text-sm">Klien</span>
              </Link>
              <Link href="/master/vendors" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <Building2 size={18} />
                <span className="text-sm">Vendor</span>
              </Link>
              <Link href="/master/coa" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <FileText size={18} />
                <span className="text-sm">Akun Akuntansi</span>
              </Link>
              <Link href="/master/banks" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <Wallet size={18} />
                <span className="text-sm">Bank & Kas</span>
              </Link>
              <Link href="/master/payment-terms" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <CreditCard size={18} />
                <span className="text-sm">Payment Terms</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase mb-2 px-3">Transaksi</h3>
            <div className="space-y-1">
              <Link href="/sales" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <Receipt size={18} />
                <span className="text-sm">Penjualan</span>
              </Link>
              <Link href="/purchases" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <FileText size={18} />
                <span className="text-sm">Pembelian</span>
              </Link>
              <Link href="/purchases/purchase-orders" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <ShoppingCart size={18} />
                <span className="text-sm">Purchase Orders</span>
              </Link>
              <Link href="/purchases/goods-receipts" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <Package size={18} />
                <span className="text-sm">Penerimaan Barang</span>
              </Link>
              <Link href="/bank-transactions" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <Wallet size={18} />
                <span className="text-sm">Transaksi Bank</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase mb-2 px-3">Akuntansi</h3>
            <div className="space-y-1">
              <Link href="/accounting/general-journal" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <BookOpen size={18} />
                <span className="text-sm">Jurnal Umum</span>
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-slate-400 uppercase mb-2 px-3">Laporan</h3>
            <div className="space-y-1">
              <Link href="/reports/general-ledger" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <BookOpen size={18} />
                <span className="text-sm">Buku Besar</span>
              </Link>
              <Link href="/reports/balance-sheet" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <PieChart size={18} />
                <span className="text-sm">Neraca</span>
              </Link>
              <Link href="/reports/profit-loss" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <PieChart size={18} />
                <span className="text-sm">Laba Rugi</span>
              </Link>
              <Link href="/reports/cash-flow" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <PieChart size={18} />
                <span className="text-sm">Arus Kas</span>
              </Link>
              <Link href="/reports/ar-aging" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <FileText size={18} />
                <span className="text-sm">Aging Piutang</span>
              </Link>
              <Link href="/reports/ap-aging" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
                <FileText size={18} />
                <span className="text-sm">Aging Hutang</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-800">
        <p className="text-xs text-slate-400">v1.0.0 - © 2026</p>
      </div>
    </aside>
  );
}
