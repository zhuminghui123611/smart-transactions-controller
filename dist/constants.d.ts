export declare const API_BASE_URL = "https://transaction.api.cx.metamask.io";
declare type SentinelApiBaseUrlMap = {
    [key: number]: string;
};
export declare const SENTINEL_API_BASE_URL_MAP: SentinelApiBaseUrlMap;
export declare enum MetaMetricsEventName {
    StxStatusUpdated = "STX Status Updated",
    StxConfirmed = "STX Confirmed",
    StxConfirmationFailed = "STX Confirmation Failed",
    ReceiveRequest = "Receive Request"
}
export declare enum MetaMetricsEventCategory {
    Transactions = "Transactions",
    Navigation = "Navigation"
}
export declare enum SmartTransactionsTraceName {
    GetFees = "Smart Transactions: Get Fees",
    SubmitTransactions = "Smart Transactions: Submit Transactions",
    CancelTransaction = "Smart Transactions: Cancel Transaction",
    FetchLiveness = "Smart Transactions: Fetch Liveness"
}
export {};
