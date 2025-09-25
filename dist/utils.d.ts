import type { TransactionMeta } from '@metamask/transaction-controller';
import type { SmartTransaction, SmartTransactionsStatus, FeatureFlags } from './types';
import { APIType, SmartTransactionStatuses, ClientId } from './types';
export declare function isSmartTransactionPending(smartTransaction: SmartTransaction): boolean;
export declare const isSmartTransactionStatusResolved: (stxStatus: SmartTransactionsStatus | string) => boolean;
export declare function getAPIRequestURL(apiType: APIType, chainId: string): string;
export declare const calculateStatus: (stxStatus: SmartTransactionsStatus) => SmartTransactionStatuses;
/**
  Generates an array of history objects sense the previous state.
  The object has the keys
    op (the operation performed),
    path (the key and if a nested object then each key will be separated with a `/`)
    value
  with the first entry having the note and a timestamp when the change took place
  @param previousState - the previous state of the object
  @param newState - the update object
  @param [note] - a optional note for the state change
  @returns
*/
export declare function generateHistoryEntry(previousState: any, newState: any, note: string): any;
/**
  Recovers previous txMeta state obj
  @returns
*/
export declare function replayHistory(_shortHistory: any): any;
/**
 * Snapshot {@code txMeta}
 * @param txMeta - the tx metadata object
 * @returns a deep clone without history
 */
export declare function snapshotFromTxMeta(txMeta: any): any;
/**
 * Returns processing time for an STX in seconds.
 * @param smartTransactionSubmittedtime
 * @returns Processing time in seconds.
 */
export declare const getStxProcessingTime: (smartTransactionSubmittedtime: number | undefined) => number | undefined;
export declare const mapKeysToCamel: (obj: Record<string, any>) => Record<string, any>;
export declare function handleFetch(request: string, options?: RequestInit): Promise<any>;
export declare const isSmartTransactionCancellable: (stxStatus: SmartTransactionsStatus) => boolean;
export declare const incrementNonceInHex: (nonceInHex: string) => string;
export declare const getTxHash: (signedTxHex: any) => string;
export declare const getSmartTransactionMetricsProperties: (smartTransaction: SmartTransaction) => {
    stx_status?: undefined;
    type?: undefined;
    processing_time?: undefined;
    is_smart_transaction?: undefined;
    stx_enabled?: undefined;
    current_stx_enabled?: undefined;
    stx_user_opt_in?: undefined;
    stx_duplicated?: undefined;
    stx_timed_out?: undefined;
    stx_proxied?: undefined;
} | {
    stx_status: string | undefined;
    type: string | undefined;
    processing_time: number | undefined;
    is_smart_transaction: boolean;
    stx_enabled: boolean;
    current_stx_enabled: boolean;
    stx_user_opt_in: boolean;
    stx_duplicated: boolean | undefined;
    stx_timed_out: boolean | undefined;
    stx_proxied: boolean | undefined;
};
export declare const getSmartTransactionMetricsSensitiveProperties: (smartTransaction: SmartTransaction) => {
    token_from_symbol?: undefined;
    token_to_symbol?: undefined;
    account_hardware_type?: undefined;
    account_type?: undefined;
    device_model?: undefined;
} | {
    token_from_symbol: string | undefined;
    token_to_symbol: string | undefined;
    account_hardware_type: string | undefined;
    account_type: string | undefined;
    device_model: string | undefined;
};
export declare const getReturnTxHashAsap: (clientId: ClientId, smartTransactionsFeatureFlags: FeatureFlags['smartTransactions']) => boolean | undefined;
export declare const shouldMarkRegularTransactionAsFailed: ({ smartTransaction, clientId, getFeatureFlags, }: {
    smartTransaction: SmartTransaction;
    clientId: ClientId;
    getFeatureFlags: () => FeatureFlags;
}) => boolean;
export declare const markRegularTransactionAsFailed: ({ smartTransaction, getRegularTransactions, updateTransaction, }: {
    smartTransaction: SmartTransaction;
    getRegularTransactions: () => TransactionMeta[];
    updateTransaction: (transaction: TransactionMeta, note: string) => void;
}) => void;
