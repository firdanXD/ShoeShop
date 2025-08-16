/**
 * File deklarasi tipe kustom untuk modul 'midtrans-client'.
 * Ini diperlukan karena pustaka ini tidak menyediakan tipe TypeScript bawaan.
 */
declare module 'midtrans-client' {
  /**
   * Interface untuk konfigurasi awal klien Snap.
   */
  interface SnapConfig {
    isProduction: boolean;
    serverKey: string;
    clientKey: string;
  }

  /**
   * Interface untuk detail transaksi.
   */
  interface TransactionDetails {
    order_id: string;
    gross_amount: number;
  }

  /**
   * Interface untuk detail item dalam transaksi.
   */
  interface ItemDetails {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }

  /**
   * Interface untuk parameter yang dikirim saat membuat transaksi.
   */
  interface TransactionParameters {
    transaction_details: TransactionDetails;
    item_details?: ItemDetails[];
    credit_card?: {
      secure: boolean;
    };
    // Anda bisa menambahkan properti lain di sini, seperti customer_details
  }

  /**
   * Interface untuk respons yang diterima dari Midtrans setelah membuat transaksi.
   */
  interface TransactionResponse {
    token: string;
    redirect_url: string;
  }

  /**
   * Kelas utama yang digunakan untuk berinteraksi dengan API Snap Midtrans.
   */
  class Snap {
    constructor(config: SnapConfig);
    createTransaction(parameters: TransactionParameters): Promise<TransactionResponse>;
  }

  export default { Snap };
  export { Snap, SnapConfig, TransactionParameters, TransactionResponse };
}
