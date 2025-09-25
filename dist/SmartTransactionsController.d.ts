/// <reference types="node" />
import type { ControllerGetStateAction, ControllerStateChangeEvent, RestrictedControllerMessenger } from '@metamask/base-controller';
import { type TraceCallback } from '@metamask/controller-utils';
import type { NetworkClientId, NetworkControllerGetNetworkClientByIdAction, NetworkControllerGetStateAction, NetworkControllerStateChangeEvent } from '@metamask/network-controller';
import type { TransactionController, TransactionMeta, TransactionParams } from '@metamask/transaction-controller';
import { MetaMetricsEventCategory, MetaMetricsEventName } from './constants';
import type { Fees, Hex, IndividualTxFees, SignedCanceledTransaction, SignedTransaction, SmartTransaction, SmartTransactionsStatus, UnsignedTransaction, GetTransactionsOptions, MetaMetricsProps, FeatureFlags, ClientId } from './types';
import { SmartTransactionStatuses } from './types';
import { getSmartTransactionMetricsProperties, getSmartTransactionMetricsSensitiveProperties } from './utils';
export declare const DEFAULT_INTERVAL: number;
/**
 * The name of the {@link SmartTransactionsController}
 */
declare const controllerName = "SmartTransactionsController";
declare type FeeEstimates = {
    approvalTxFees: IndividualTxFees | null;
    tradeTxFees: IndividualTxFees | null;
};
export declare type SmartTransactionsControllerState = {
    smartTransactionsState: {
        smartTransactions: Record<Hex, SmartTransaction[]>;
        userOptIn: boolean | null;
        userOptInV2: boolean | null;
        liveness: boolean | null;
        fees: FeeEstimates;
        feesByChainId: Record<Hex, FeeEstimates>;
        livenessByChainId: Record<Hex, boolean>;
    };
};
/**
 * Get the default {@link SmartTransactionsController} state.
 *
 * @returns The default {@link SmartTransactionsController} state.
 */
export declare function getDefaultSmartTransactionsControllerState(): SmartTransactionsControllerState;
export declare type SmartTransactionsControllerGetStateAction = ControllerGetStateAction<typeof controllerName, SmartTransactionsControllerState>;
/**
 * The actions that can be performed using the {@link SmartTransactionsController}.
 */
export declare type SmartTransactionsControllerActions = SmartTransactionsControllerGetStateAction;
declare type AllowedActions = NetworkControllerGetNetworkClientByIdAction | NetworkControllerGetStateAction;
export declare type SmartTransactionsControllerStateChangeEvent = ControllerStateChangeEvent<typeof controllerName, SmartTransactionsControllerState>;
export declare type SmartTransactionsControllerSmartTransactionEvent = {
    type: 'SmartTransactionsController:smartTransaction';
    payload: [SmartTransaction];
};
export declare type SmartTransactionsControllerSmartTransactionConfirmationDoneEvent = {
    type: 'SmartTransactionsController:smartTransactionConfirmationDone';
    payload: [SmartTransaction];
};
/**
 * The events that {@link SmartTransactionsController} can emit.
 */
export declare type SmartTransactionsControllerEvents = SmartTransactionsControllerStateChangeEvent | SmartTransactionsControllerSmartTransactionEvent | SmartTransactionsControllerSmartTransactionConfirmationDoneEvent;
declare type AllowedEvents = NetworkControllerStateChangeEvent;
/**
 * The messenger of the {@link SmartTransactionsController}.
 */
export declare type SmartTransactionsControllerMessenger = RestrictedControllerMessenger<typeof controllerName, SmartTransactionsControllerActions | AllowedActions, SmartTransactionsControllerEvents | AllowedEvents, AllowedActions['type'], AllowedEvents['type']>;
declare type SmartTransactionsControllerOptions = {
    interval?: number;
    clientId: ClientId;
    chainId?: Hex;
    supportedChainIds?: Hex[];
    getNonceLock: TransactionController['getNonceLock'];
    confirmExternalTransaction: TransactionController['confirmExternalTransaction'];
    trackMetaMetricsEvent: (event: {
        event: MetaMetricsEventName;
        category: MetaMetricsEventCategory;
        properties?: ReturnType<typeof getSmartTransactionMetricsProperties>;
        sensitiveProperties?: ReturnType<typeof getSmartTransactionMetricsSensitiveProperties>;
    }, options?: {
        metaMetricsId?: string;
    } & Record<string, boolean>) => void;
    state?: Partial<SmartTransactionsControllerState>;
    messenger: SmartTransactionsControllerMessenger;
    getTransactions: (options?: GetTransactionsOptions) => TransactionMeta[];
    getMetaMetricsProps: () => Promise<MetaMetricsProps>;
    getFeatureFlags: () => FeatureFlags;
    updateTransaction: (transaction: TransactionMeta, note: string) => void;
    trace?: TraceCallback;
};
export declare type SmartTransactionsControllerPollingInput = {
    chainIds: Hex[];
};
declare const SmartTransactionsController_base: (abstract new (...args: any[]) => {
    readonly "__#787890@#intervalIds": Record<string, NodeJS.Timeout>;
    "__#787890@#intervalLength": number | undefined;
    setIntervalLength(intervalLength: number): void;
    getIntervalLength(): number | undefined;
    _startPolling(input: SmartTransactionsControllerPollingInput): void;
    _stopPollingByPollingTokenSetId(key: string): void;
    readonly "__#787882@#pollingTokenSets": Map<string, Set<string>>;
    "__#787882@#callbacks": Map<string, Set<(input: SmartTransactionsControllerPollingInput) => void>>;
    _executePoll(input: SmartTransactionsControllerPollingInput): Promise<void>;
    startPolling(input: SmartTransactionsControllerPollingInput): string;
    stopAllPolling(): void;
    stopPollingByPollingToken(pollingToken: string): void;
    onPollingComplete(input: SmartTransactionsControllerPollingInput, callback: (input: SmartTransactionsControllerPollingInput) => void): void;
}) & typeof import("@metamask/base-controller").BaseController;
export default class SmartTransactionsController extends SmartTransactionsController_base<typeof controllerName, SmartTransactionsControllerState, SmartTransactionsControllerMessenger> {
    #private;
    timeoutHandle?: NodeJS.Timeout;
    constructor({ interval, clientId, chainId: InitialChainId, supportedChainIds, getNonceLock, confirmExternalTransaction, trackMetaMetricsEvent, state, messenger, getTransactions, getMetaMetricsProps, getFeatureFlags, updateTransaction, trace, }: SmartTransactionsControllerOptions);
    _executePoll({ chainIds, }: SmartTransactionsControllerPollingInput): Promise<void>;
    checkPoll({ smartTransactionsState: { smartTransactions }, }: SmartTransactionsControllerState): void;
    initializeSmartTransactionsForChainId(): void;
    poll(interval?: number): Promise<void>;
    stop(): Promise<void>;
    setOptInState(optInState: boolean | null): void;
    trackStxStatusChange(smartTransaction: SmartTransaction, prevSmartTransaction?: SmartTransaction): void;
    isNewSmartTransaction(smartTransactionUuid: string, chainId?: Hex): boolean;
    updateSmartTransaction(smartTransaction: SmartTransaction, { networkClientId }?: {
        networkClientId?: NetworkClientId;
    }): void;
    updateSmartTransactions({ chainIds, }?: {
        chainIds: Hex[];
    }): Promise<void>;
    fetchSmartTransactionsStatus(transactions: {
        uuid: string;
        networkClientId?: NetworkClientId;
        chainId: Hex;
    }[]): Promise<Record<string, SmartTransactionsStatus>>;
    clearFees(): Fees;
    getFees(tradeTx: UnsignedTransaction, approvalTx?: UnsignedTransaction, { networkClientId }?: {
        networkClientId?: NetworkClientId;
    }): Promise<Fees>;
    submitSignedTransactions({ transactionMeta, txParams, signedTransactions, signedCanceledTransactions, networkClientId, }: {
        signedTransactions: SignedTransaction[];
        signedCanceledTransactions?: SignedCanceledTransaction[];
        transactionMeta?: TransactionMeta;
        txParams?: TransactionParams;
        networkClientId?: NetworkClientId;
    }): Promise<any>;
    cancelSmartTransaction(uuid: string, { networkClientId, }?: {
        networkClientId?: NetworkClientId;
    }): Promise<void>;
    fetchLiveness({ networkClientId, }?: {
        networkClientId?: NetworkClientId;
    }): Promise<boolean>;
    setStatusRefreshInterval(interval: number): Promise<void>;
    getTransactions({ addressFrom, status, }: {
        addressFrom: string;
        status: SmartTransactionStatuses;
    }): SmartTransaction[];
    getSmartTransactionByMinedTxHash(txHash: string | undefined): SmartTransaction | undefined;
    wipeSmartTransactions({ address, ignoreNetwork, }: {
        address: string;
        ignoreNetwork?: boolean;
    }): void;
}
export {};
