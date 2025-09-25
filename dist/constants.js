"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmartTransactionsTraceName = exports.MetaMetricsEventCategory = exports.MetaMetricsEventName = exports.SENTINEL_API_BASE_URL_MAP = exports.API_BASE_URL = void 0;
exports.API_BASE_URL = 'https://transaction.api.cx.metamask.io';
// The map with types applied
exports.SENTINEL_API_BASE_URL_MAP = {
    1: 'https://tx-sentinel-ethereum-mainnet.api.cx.metamask.io',
    56: 'https://tx-sentinel-bsc-mainnet.api.cx.metamask.io',
    8453: 'https://tx-sentinel-base-mainnet.api.cx.metamask.io',
    42161: 'https://tx-sentinel-arbitrum-mainnet.api.cx.metamask.io',
    59144: 'https://tx-sentinel-linea-mainnet.api.cx.metamask.io',
    11155111: 'https://tx-sentinel-ethereum-sepolia.api.cx.metamask.io',
};
var MetaMetricsEventName;
(function (MetaMetricsEventName) {
    MetaMetricsEventName["StxStatusUpdated"] = "STX Status Updated";
    MetaMetricsEventName["StxConfirmed"] = "STX Confirmed";
    MetaMetricsEventName["StxConfirmationFailed"] = "STX Confirmation Failed";
    MetaMetricsEventName["ReceiveRequest"] = "Receive Request";
})(MetaMetricsEventName = exports.MetaMetricsEventName || (exports.MetaMetricsEventName = {}));
var MetaMetricsEventCategory;
(function (MetaMetricsEventCategory) {
    MetaMetricsEventCategory["Transactions"] = "Transactions";
    MetaMetricsEventCategory["Navigation"] = "Navigation";
})(MetaMetricsEventCategory = exports.MetaMetricsEventCategory || (exports.MetaMetricsEventCategory = {}));
var SmartTransactionsTraceName;
(function (SmartTransactionsTraceName) {
    SmartTransactionsTraceName["GetFees"] = "Smart Transactions: Get Fees";
    SmartTransactionsTraceName["SubmitTransactions"] = "Smart Transactions: Submit Transactions";
    SmartTransactionsTraceName["CancelTransaction"] = "Smart Transactions: Cancel Transaction";
    SmartTransactionsTraceName["FetchLiveness"] = "Smart Transactions: Fetch Liveness";
})(SmartTransactionsTraceName = exports.SmartTransactionsTraceName || (exports.SmartTransactionsTraceName = {}));
//# sourceMappingURL=constants.js.map