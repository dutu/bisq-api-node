// SPDX-License-Identifier: AGPL-3.0-or-later
// Derived from the Bisq protobuf definitions at https://github.com/bisq-network/bisq.
// See proto/README.md for the pinned upstream revision and local modifications.
// Generated from proto/grpc_services.proto by scripts/generate-types.js. Do not edit.

export interface BisqOptions {
  /** gRPC daemon target, for example 127.0.0.1:50051. */
  ipAddress: string
  /** Bisq daemon API password, sent as gRPC metadata. */
  password: string
  /** Request deadline in milliseconds. Defaults to 10000. */
  timeout?: number | undefined
}

export interface DisputeAgentsService {
  registerDisputeAgent(parameters?: RegisterDisputeAgentRequest): Promise<RegisterDisputeAgentReply>
}

export interface HelpService {
  getMethodHelp(parameters?: GetMethodHelpRequest): Promise<GetMethodHelpReply>
}

export interface OffersService {
  getOfferCategory(parameters?: GetOfferCategoryRequest): Promise<GetOfferCategoryReply>
  getBsqSwapOffer(parameters?: GetOfferRequest): Promise<GetBsqSwapOfferReply>
  getOffer(parameters?: GetOfferRequest): Promise<GetOfferReply>
  getMyBsqSwapOffer(parameters?: GetMyOfferRequest): Promise<GetMyBsqSwapOfferReply>
  getBsqSwapOffers(parameters?: GetBsqSwapOffersRequest): Promise<GetBsqSwapOffersReply>
  getOffers(parameters?: GetOffersRequest): Promise<GetOffersReply>
  getMyBsqSwapOffers(parameters?: GetBsqSwapOffersRequest): Promise<GetMyBsqSwapOffersReply>
  getMyOffers(parameters?: GetMyOffersRequest): Promise<GetMyOffersReply>
  createBsqSwapOffer(parameters?: CreateBsqSwapOfferRequest): Promise<CreateBsqSwapOfferReply>
  createOffer(parameters?: CreateOfferRequest): Promise<CreateOfferReply>
  cloneOffer(parameters?: CloneOfferRequest): Promise<CloneOfferReply>
  editOffer(parameters?: EditOfferRequest): Promise<EditOfferReply>
  cancelOffer(parameters?: CancelOfferRequest): Promise<CancelOfferReply>
}

export interface PaymentAccountsService {
  createPaymentAccount(parameters?: CreatePaymentAccountRequest): Promise<CreatePaymentAccountReply>
  getPaymentAccounts(parameters?: GetPaymentAccountsRequest): Promise<GetPaymentAccountsReply>
  getPaymentMethods(parameters?: GetPaymentMethodsRequest): Promise<GetPaymentMethodsReply>
  getPaymentAccountForm(parameters?: GetPaymentAccountFormRequest): Promise<GetPaymentAccountFormReply>
  createCryptoCurrencyPaymentAccount(parameters?: CreateCryptoCurrencyPaymentAccountRequest): Promise<CreateCryptoCurrencyPaymentAccountReply>
  getCryptoCurrencyPaymentMethods(parameters?: GetCryptoCurrencyPaymentMethodsRequest): Promise<GetCryptoCurrencyPaymentMethodsReply>
}

export interface PriceService {
  getMarketPrice(parameters?: MarketPriceRequest): Promise<MarketPriceReply>
  getAverageBsqTradePrice(parameters?: GetAverageBsqTradePriceRequest): Promise<GetAverageBsqTradePriceReply>
}

export interface ShutdownServerService {
  stop(parameters?: StopRequest): Promise<StopReply>
}

export interface TradesService {
  getTrade(parameters?: GetTradeRequest): Promise<GetTradeReply>
  getTrades(parameters?: GetTradesRequest): Promise<GetTradesReply>
  /** @deprecated Use takeOfferByHash with the offer_payload_hash. */
  takeOffer(parameters?: TakeOfferRequest): Promise<TakeOfferReply>
  takeOfferByHash(parameters?: TakeOfferRequest): Promise<TakeOfferReply>
  confirmPaymentStarted(parameters?: ConfirmPaymentStartedRequest): Promise<ConfirmPaymentStartedReply>
  confirmPaymentStartedXmr(parameters?: ConfirmPaymentStartedXmrRequest): Promise<ConfirmPaymentStartedReply>
  confirmPaymentReceived(parameters?: ConfirmPaymentReceivedRequest): Promise<ConfirmPaymentReceivedReply>
  closeTrade(parameters?: CloseTradeRequest): Promise<CloseTradeReply>
  failTrade(parameters?: FailTradeRequest): Promise<FailTradeReply>
  unFailTrade(parameters?: UnFailTradeRequest): Promise<UnFailTradeReply>
  withdrawFunds(parameters?: WithdrawFundsRequest): Promise<WithdrawFundsReply>
}

export interface WalletsService {
  getNetwork(parameters?: GetNetworkRequest): Promise<GetNetworkReply>
  getDaoStatus(parameters?: GetDaoStatusRequest): Promise<GetDaoStatusReply>
  getWalletSyncStatus(parameters?: GetWalletSyncStatusRequest): Promise<GetWalletSyncStatusReply>
  getBalances(parameters?: GetBalancesRequest): Promise<GetBalancesReply>
  getAddressBalance(parameters?: GetAddressBalanceRequest): Promise<GetAddressBalanceReply>
  getUnusedBsqAddress(parameters?: GetUnusedBsqAddressRequest): Promise<GetUnusedBsqAddressReply>
  sendBsq(parameters?: SendBsqRequest): Promise<SendBsqReply>
  sendBtc(parameters?: SendBtcRequest): Promise<SendBtcReply>
  sendBtcFromAddresses(parameters?: SendBtcFromAddressesRequest): Promise<SendBtcReply>
  verifyBsqSentToAddress(parameters?: VerifyBsqSentToAddressRequest): Promise<VerifyBsqSentToAddressReply>
  getTxFeeRate(parameters?: GetTxFeeRateRequest): Promise<GetTxFeeRateReply>
  setTxFeeRatePreference(parameters?: SetTxFeeRatePreferenceRequest): Promise<SetTxFeeRatePreferenceReply>
  unsetTxFeeRatePreference(parameters?: UnsetTxFeeRatePreferenceRequest): Promise<UnsetTxFeeRatePreferenceReply>
  getTransactions(parameters?: GetTransactionsRequest): Promise<GetTransactionsReply>
  getTransaction(parameters?: GetTransactionRequest): Promise<GetTransactionReply>
  getFundingAddresses(parameters?: GetFundingAddressesRequest): Promise<GetFundingAddressesReply>
  setWalletPassword(parameters?: SetWalletPasswordRequest): Promise<SetWalletPasswordReply>
  removeWalletPassword(parameters?: RemoveWalletPasswordRequest): Promise<RemoveWalletPasswordReply>
  lockWallet(parameters?: LockWalletRequest): Promise<LockWalletReply>
  unlockWallet(parameters?: UnlockWalletRequest): Promise<UnlockWalletReply>
}

export interface GetVersionService {
  getVersion(parameters?: GetVersionRequest): Promise<GetVersionReply>
}

export interface DaoService {
  getCycleInfo(parameters?: GetCycleInfoRequest): Promise<GetCycleInfoReply>
  getCycles(parameters?: GetCyclesRequest): Promise<GetCyclesReply>
  getProposals(parameters?: GetProposalsRequest): Promise<GetProposalsReply>
  getBallots(parameters?: GetBallotsRequest): Promise<GetBallotsReply>
  getMyVotes(parameters?: GetMyVotesRequest): Promise<GetMyVotesReply>
  getVoteResults(parameters?: GetVoteResultsRequest): Promise<GetVoteResultsReply>
  getBondedRoles(parameters?: GetBondedRolesRequest): Promise<GetBondedRolesReply>
  getDaoParamValue(parameters?: GetDaoParamValueRequest): Promise<GetDaoParamValueReply>
  createCompensationProposal(parameters?: CreateCompensationProposalRequest): Promise<CreateProposalReply>
  createReimbursementProposal(parameters?: CreateReimbursementProposalRequest): Promise<CreateProposalReply>
  createChangeParamProposal(parameters?: CreateChangeParamProposalRequest): Promise<CreateProposalReply>
  createBondedRoleProposal(parameters?: CreateBondedRoleProposalRequest): Promise<CreateProposalReply>
  createConfiscateBondProposal(parameters?: CreateConfiscateBondProposalRequest): Promise<CreateProposalReply>
  createGenericProposal(parameters?: CreateGenericProposalRequest): Promise<CreateProposalReply>
  createRemoveAssetProposal(parameters?: CreateRemoveAssetProposalRequest): Promise<CreateProposalReply>
  setVote(parameters?: SetVoteRequest): Promise<SetVoteReply>
  publishBlindVote(parameters?: PublishBlindVoteRequest): Promise<PublishBlindVoteReply>
  getRawTransaction(parameters?: GetRawTransactionRequest): Promise<GetRawTransactionReply>
}

export interface RegisterDisputeAgentRequest {
  dispute_agent_type?: string | undefined
  registration_key?: string | undefined
}

export interface RegisterDisputeAgentReply {
}

export interface GetMethodHelpRequest {
  method_name?: string | undefined
}

export interface GetMethodHelpReply {
  method_help?: string | undefined
}

export interface GetOfferCategoryRequest {
  id?: string | undefined
  is_my_offer?: boolean | undefined
  offer_payload_hash?: string | undefined
}

export interface GetOfferCategoryReply {
  offer_category?: 'UNKNOWN' | 'FIAT' | 'ALTCOIN' | 'BSQ_SWAP' | undefined
}

export interface GetOfferRequest {
  id?: string | undefined
  offer_payload_hash?: string | undefined
}

export interface GetBsqSwapOfferReply {
  bsq_swap_offer?: OfferInfo | null | undefined
}

export interface GetOfferReply {
  offer?: OfferInfo | null | undefined
}

export interface GetMyOfferRequest {
  id?: string | undefined
}

export interface GetMyBsqSwapOfferReply {
  bsq_swap_offer?: OfferInfo | null | undefined
}

export interface GetBsqSwapOffersRequest {
  direction?: string | undefined
}

export interface GetBsqSwapOffersReply {
  bsq_swap_offers?: Array<OfferInfo> | undefined
}

export interface GetOffersRequest {
  direction?: string | undefined
  currency_code?: string | undefined
}

export interface GetOffersReply {
  offers?: Array<OfferInfo> | undefined
}

export interface GetMyBsqSwapOffersReply {
  bsq_swap_offers?: Array<OfferInfo> | undefined
}

export interface GetMyOffersRequest {
  direction?: string | undefined
  currency_code?: string | undefined
}

export interface GetMyOffersReply {
  offers?: Array<OfferInfo> | undefined
}

export interface CreateBsqSwapOfferRequest {
  direction?: string | undefined
  amount?: string | undefined
  min_amount?: string | undefined
  price?: string | undefined
}

export interface CreateBsqSwapOfferReply {
  bsq_swap_offer?: OfferInfo | null | undefined
}

export interface CreateOfferRequest {
  currency_code?: string | undefined
  direction?: string | undefined
  price?: string | undefined
  use_market_based_price?: boolean | undefined
  market_price_margin_pct?: number | undefined
  amount?: string | undefined
  min_amount?: string | undefined
  buyer_security_deposit_pct?: number | undefined
  trigger_price?: string | undefined
  payment_account_id?: string | undefined
  maker_fee_currency_code?: string | undefined
}

export interface CreateOfferReply {
  offer?: OfferInfo | null | undefined
}

export interface CloneOfferRequest {
  source_offer_id?: string | undefined
  price?: string | undefined
  use_market_based_price?: boolean | undefined
  market_price_margin_pct?: number | undefined
  trigger_price?: string | undefined
  payment_account_id?: string | undefined
}

export interface CloneOfferReply {
  offer?: OfferInfo | null | undefined
}

export interface EditOfferRequest {
  id?: string | undefined
  price?: string | undefined
  use_market_based_price?: boolean | undefined
  market_price_margin_pct?: number | undefined
  trigger_price?: string | undefined
  enable?: number | undefined
  edit_type?: 'ACTIVATION_STATE_ONLY' | 'FIXED_PRICE_ONLY' | 'FIXED_PRICE_AND_ACTIVATION_STATE' | 'MKT_PRICE_MARGIN_ONLY' | 'MKT_PRICE_MARGIN_AND_ACTIVATION_STATE' | 'TRIGGER_PRICE_ONLY' | 'TRIGGER_PRICE_AND_ACTIVATION_STATE' | 'MKT_PRICE_MARGIN_AND_TRIGGER_PRICE' | 'MKT_PRICE_MARGIN_AND_TRIGGER_PRICE_AND_ACTIVATION_STATE' | undefined
}

export interface EditOfferReply {
}

export interface CancelOfferRequest {
  id?: string | undefined
}

export interface CancelOfferReply {
}

export interface CreatePaymentAccountRequest {
  payment_account_form?: string | undefined
}

export interface CreatePaymentAccountReply {
  payment_account?: PaymentAccount | null | undefined
}

export interface GetPaymentAccountsRequest {
}

export interface GetPaymentAccountsReply {
  payment_accounts?: Array<PaymentAccount> | undefined
}

export interface GetPaymentMethodsRequest {
}

export interface GetPaymentMethodsReply {
  payment_methods?: Array<PaymentMethod> | undefined
}

export interface GetPaymentAccountFormRequest {
  payment_method_id?: string | undefined
}

export interface GetPaymentAccountFormReply {
  payment_account_form_json?: string | undefined
}

export interface CreateCryptoCurrencyPaymentAccountRequest {
  account_name?: string | undefined
  currency_code?: string | undefined
  address?: string | undefined
  trade_instant?: boolean | undefined
}

export interface CreateCryptoCurrencyPaymentAccountReply {
  payment_account?: PaymentAccount | null | undefined
}

export interface GetCryptoCurrencyPaymentMethodsRequest {
}

export interface GetCryptoCurrencyPaymentMethodsReply {
  payment_methods?: Array<PaymentMethod> | undefined
}

export interface MarketPriceRequest {
  currency_code?: string | undefined
}

export interface MarketPriceReply {
  price?: number | undefined
}

export interface GetAverageBsqTradePriceRequest {
  days?: number | undefined
}

export interface GetAverageBsqTradePriceReply {
  price?: AverageBsqTradePrice | null | undefined
}

export interface StopRequest {
}

export interface StopReply {
}

export interface GetTradeRequest {
  trade_id?: string | undefined
}

export interface GetTradeReply {
  trade?: TradeInfo | null | undefined
}

export interface GetTradesRequest {
  category?: 'OPEN' | 'CLOSED' | 'FAILED' | undefined
}

export interface GetTradesReply {
  trades?: Array<TradeInfo> | undefined
}

export interface TakeOfferRequest {
  offer_id?: string | undefined
  payment_account_id?: string | undefined
  taker_fee_currency_code?: string | undefined
  amount?: string | undefined
  offer_payload_hash?: string | undefined
}

export interface TakeOfferReply {
  trade?: TradeInfo | null | undefined
  failure_reason?: AvailabilityResultWithDescription | null | undefined
}

export interface ConfirmPaymentStartedRequest {
  trade_id?: string | undefined
}

export interface ConfirmPaymentStartedReply {
}

export interface ConfirmPaymentStartedXmrRequest {
  trade_id?: string | undefined
  tx_id?: string | undefined
  tx_key?: string | undefined
}

export interface ConfirmPaymentReceivedRequest {
  trade_id?: string | undefined
}

export interface ConfirmPaymentReceivedReply {
}

export interface CloseTradeRequest {
  trade_id?: string | undefined
}

export interface CloseTradeReply {
}

export interface FailTradeRequest {
  trade_id?: string | undefined
}

export interface FailTradeReply {
}

export interface UnFailTradeRequest {
  trade_id?: string | undefined
}

export interface UnFailTradeReply {
}

export interface WithdrawFundsRequest {
  trade_id?: string | undefined
  address?: string | undefined
  memo?: string | undefined
}

export interface WithdrawFundsReply {
}

export interface GetNetworkRequest {
}

export interface GetNetworkReply {
  network?: string | undefined
}

export interface GetDaoStatusRequest {
}

export interface GetDaoStatusReply {
  is_dao_state_ready_and_in_sync?: boolean | undefined
}

export interface GetWalletSyncStatusRequest {
}

export interface GetWalletSyncStatusReply {
  is_chain_height_synced_within_tolerance?: boolean | undefined
  best_chain_height?: number | undefined
}

export interface GetBalancesRequest {
  currency_code?: string | undefined
}

export interface GetBalancesReply {
  balances?: BalancesInfo | null | undefined
}

export interface GetAddressBalanceRequest {
  address?: string | undefined
}

export interface GetAddressBalanceReply {
  address_balance_info?: AddressBalanceInfo | null | undefined
}

export interface GetUnusedBsqAddressRequest {
}

export interface GetUnusedBsqAddressReply {
  address?: string | undefined
}

export interface SendBsqRequest {
  address?: string | undefined
  amount?: string | undefined
  tx_fee_rate?: string | undefined
}

export interface SendBsqReply {
  tx_info?: TxInfo | null | undefined
}

export interface SendBtcRequest {
  address?: string | undefined
  amount?: string | undefined
  tx_fee_rate?: string | undefined
  memo?: string | undefined
}

export interface SendBtcReply {
  tx_info?: TxInfo | null | undefined
}

export interface SendBtcFromAddressesRequest {
  address?: string | undefined
  amount?: string | undefined
  tx_fee_rate?: string | undefined
  memo?: string | undefined
  source_addresses?: Array<string> | undefined
}

export interface VerifyBsqSentToAddressRequest {
  address?: string | undefined
  amount?: string | undefined
}

export interface VerifyBsqSentToAddressReply {
  is_amount_received?: boolean | undefined
}

export interface GetTxFeeRateRequest {
}

export interface GetTxFeeRateReply {
  tx_fee_rate_info?: TxFeeRateInfo | null | undefined
}

export interface SetTxFeeRatePreferenceRequest {
  tx_fee_rate_preference?: string | undefined
}

export interface SetTxFeeRatePreferenceReply {
  tx_fee_rate_info?: TxFeeRateInfo | null | undefined
}

export interface UnsetTxFeeRatePreferenceRequest {
}

export interface UnsetTxFeeRatePreferenceReply {
  tx_fee_rate_info?: TxFeeRateInfo | null | undefined
}

export interface GetTransactionsRequest {
}

export interface GetTransactionsReply {
  tx_info?: Array<TxInfo> | undefined
}

export interface GetTransactionRequest {
  tx_id?: string | undefined
}

export interface GetTransactionReply {
  tx_info?: TxInfo | null | undefined
}

export interface GetFundingAddressesRequest {
  only_funded?: boolean | undefined
}

export interface GetFundingAddressesReply {
  address_balance_info?: Array<AddressBalanceInfo> | undefined
}

export interface SetWalletPasswordRequest {
  password?: string | undefined
  new_password?: string | undefined
}

export interface SetWalletPasswordReply {
}

export interface RemoveWalletPasswordRequest {
  password?: string | undefined
}

export interface RemoveWalletPasswordReply {
}

export interface LockWalletRequest {
}

export interface LockWalletReply {
}

export interface UnlockWalletRequest {
  password?: string | undefined
  timeout?: string | undefined
}

export interface UnlockWalletReply {
}

export interface GetVersionRequest {
}

export interface GetVersionReply {
  version?: string | undefined
}

export interface GetCycleInfoRequest {
}

export interface GetCycleInfoReply {
  cycle_index?: number | undefined
  chain_height?: number | undefined
  phase?: 'DAO_PHASE_UNDEFINED' | 'DAO_PHASE_PROPOSAL' | 'DAO_PHASE_BREAK1' | 'DAO_PHASE_BLIND_VOTE' | 'DAO_PHASE_BREAK2' | 'DAO_PHASE_VOTE_REVEAL' | 'DAO_PHASE_BREAK3' | 'DAO_PHASE_RESULT' | undefined
  first_block_of_cycle?: number | undefined
  last_block_of_cycle?: number | undefined
  first_block_of_phase?: number | undefined
  last_block_of_phase?: number | undefined
  duration_of_phase?: number | undefined
  blocks_remaining_in_phase?: number | undefined
  is_dao_state_in_sync?: boolean | undefined
  num_blind_votes_in_current_cycle?: number | undefined
  num_proposals_in_current_cycle?: number | undefined
}

export interface GetCyclesRequest {
}

export interface GetCyclesReply {
  cycles?: Array<CycleInfo> | undefined
}

export interface GetProposalsRequest {
  filter?: 'ACTIVE_OR_MY_UNCONFIRMED' | 'MY' | 'ALL' | 'FOR_CYCLE' | undefined
  cycle_index?: number | undefined
}

export interface GetProposalsReply {
  proposals?: Array<ProposalInfo> | undefined
}

export interface GetBallotsRequest {
}

export interface GetBallotsReply {
  ballots?: Array<BallotInfo> | undefined
}

export interface GetMyVotesRequest {
}

export interface GetMyVotesReply {
  votes?: Array<MyVoteInfo> | undefined
}

export interface GetVoteResultsRequest {
  cycle_index?: number | undefined
}

export interface GetVoteResultsReply {
  evaluated_proposals?: Array<EvaluatedProposalInfo> | undefined
}

export interface GetBondedRolesRequest {
}

export interface GetBondedRolesReply {
  roles?: Array<BondedRoleInfo> | undefined
}

export interface GetDaoParamValueRequest {
  param?: string | undefined
}

export interface GetDaoParamValueReply {
  value?: string | undefined
}

export interface CreateCompensationProposalRequest {
  name?: string | undefined
  link?: string | undefined
  requested_bsq?: string | undefined
  burning_man_receiver_address?: string | undefined
}

export interface CreateProposalReply {
  proposal?: ProposalInfo | null | undefined
}

export interface CreateReimbursementProposalRequest {
  name?: string | undefined
  link?: string | undefined
  requested_bsq?: string | undefined
}

export interface CreateChangeParamProposalRequest {
  name?: string | undefined
  link?: string | undefined
  param?: string | undefined
  param_value?: string | undefined
}

export interface CreateBondedRoleProposalRequest {
  bonded_role_type?: string | undefined
  name?: string | undefined
  link?: string | undefined
}

export interface CreateConfiscateBondProposalRequest {
  name?: string | undefined
  link?: string | undefined
  lockup_tx_id?: string | undefined
}

export interface CreateGenericProposalRequest {
  name?: string | undefined
  link?: string | undefined
}

export interface CreateRemoveAssetProposalRequest {
  name?: string | undefined
  link?: string | undefined
  asset_code?: string | undefined
}

export interface SetVoteRequest {
  proposal_tx_id?: string | undefined
  vote?: string | undefined
}

export interface SetVoteReply {
}

export interface PublishBlindVoteRequest {
  stake?: string | undefined
}

export interface PublishBlindVoteReply {
  blind_vote_tx_id?: string | undefined
}

export interface GetRawTransactionRequest {
  tx_id?: string | undefined
}

export interface GetRawTransactionReply {
  raw_tx_hex?: string | undefined
}

export type GetOfferCategoryReply_OfferCategory = 'UNKNOWN' | 'FIAT' | 'ALTCOIN' | 'BSQ_SWAP'

export interface OfferInfo {
  id?: string | undefined
  direction?: string | undefined
  price?: string | undefined
  use_market_based_price?: boolean | undefined
  market_price_margin_pct?: number | undefined
  amount?: string | undefined
  min_amount?: string | undefined
  volume?: string | undefined
  min_volume?: string | undefined
  buyer_security_deposit?: string | undefined
  trigger_price?: string | undefined
  is_currency_for_maker_fee_btc?: boolean | undefined
  payment_account_id?: string | undefined
  payment_method_id?: string | undefined
  payment_method_short_name?: string | undefined
  base_currency_code?: string | undefined
  counter_currency_code?: string | undefined
  date?: string | undefined
  state?: string | undefined
  seller_security_deposit?: string | undefined
  offer_fee_payment_tx_id?: string | undefined
  tx_fee?: string | undefined
  maker_fee?: string | undefined
  is_activated?: boolean | undefined
  is_my_offer?: boolean | undefined
  is_my_pending_offer?: boolean | undefined
  is_bsq_swap_offer?: boolean | undefined
  owner_node_address?: string | undefined
  pub_key_ring?: string | undefined
  version_nr?: string | undefined
  protocol_version?: number | undefined
  offer_payload_hash?: string | undefined
}

export type EditOfferRequest_EditType = 'ACTIVATION_STATE_ONLY' | 'FIXED_PRICE_ONLY' | 'FIXED_PRICE_AND_ACTIVATION_STATE' | 'MKT_PRICE_MARGIN_ONLY' | 'MKT_PRICE_MARGIN_AND_ACTIVATION_STATE' | 'TRIGGER_PRICE_ONLY' | 'TRIGGER_PRICE_AND_ACTIVATION_STATE' | 'MKT_PRICE_MARGIN_AND_TRIGGER_PRICE' | 'MKT_PRICE_MARGIN_AND_TRIGGER_PRICE_AND_ACTIVATION_STATE'

export interface PaymentAccount {
  id?: string | undefined
  creation_date?: string | undefined
  payment_method?: PaymentMethod | null | undefined
  account_name?: string | undefined
  trade_currencies?: Array<TradeCurrency> | undefined
  selected_trade_currency?: TradeCurrency | null | undefined
  payment_account_payload?: PaymentAccountPayload | null | undefined
  extra_data?: Record<string, string> | undefined
}

export interface PaymentMethod {
  id?: string | undefined
  max_trade_period?: string | undefined
  max_trade_limit?: string | undefined
}

export interface AverageBsqTradePrice {
  usd_price?: string | undefined
  btc_price?: string | undefined
}

export interface TradeInfo {
  offer?: OfferInfo | null | undefined
  trade_id?: string | undefined
  short_id?: string | undefined
  date?: string | undefined
  role?: string | undefined
  is_currency_for_taker_fee_btc?: boolean | undefined
  tx_fee_as_long?: string | undefined
  taker_fee_as_long?: string | undefined
  taker_fee_tx_id?: string | undefined
  deposit_tx_id?: string | undefined
  payout_tx_id?: string | undefined
  trade_amount_as_long?: string | undefined
  trade_price?: string | undefined
  trading_peer_node_address?: string | undefined
  state?: string | undefined
  phase?: string | undefined
  trade_period_state?: string | undefined
  is_deposit_published?: boolean | undefined
  is_deposit_confirmed?: boolean | undefined
  is_payment_started_message_sent?: boolean | undefined
  is_payment_received_message_sent?: boolean | undefined
  is_payout_published?: boolean | undefined
  is_completed?: boolean | undefined
  contract_as_json?: string | undefined
  contract?: ContractInfo | null | undefined
  trade_volume?: string | undefined
  bsq_swap_trade_info?: BsqSwapTradeInfo | null | undefined
  closing_status?: string | undefined
  has_failed?: boolean | undefined
  error_message?: string | undefined
  auto_conf_tx_id?: string | undefined
  auto_conf_tx_key?: string | undefined
}

export type GetTradesRequest_Category = 'OPEN' | 'CLOSED' | 'FAILED'

export interface AvailabilityResultWithDescription {
  availability_result?: 'PB_ERROR' | 'UNKNOWN_FAILURE' | 'AVAILABLE' | 'OFFER_TAKEN' | 'PRICE_OUT_OF_TOLERANCE' | 'MARKET_PRICE_NOT_AVAILABLE' | 'NO_ARBITRATORS' | 'NO_MEDIATORS' | 'USER_IGNORED' | 'MISSING_MANDATORY_CAPABILITY' | 'NO_REFUND_AGENTS' | 'UNCONF_TX_LIMIT_HIT' | 'MAKER_DENIED_API_USER' | 'PRICE_CHECK_FAILED' | 'INVALID_SNAPSHOT_HEIGHT' | undefined
  description?: string | undefined
}

export interface BalancesInfo {
  bsq?: BsqBalanceInfo | null | undefined
  btc?: BtcBalanceInfo | null | undefined
}

export interface AddressBalanceInfo {
  address?: string | undefined
  balance?: string | undefined
  num_confirmations?: string | undefined
  is_address_unused?: boolean | undefined
}

export interface TxInfo {
  tx_id?: string | undefined
  input_sum?: string | undefined
  output_sum?: string | undefined
  fee?: string | undefined
  size?: number | undefined
  is_pending?: boolean | undefined
  memo?: string | undefined
}

export interface TxFeeRateInfo {
  use_custom_tx_fee_rate?: boolean | undefined
  custom_tx_fee_rate?: string | undefined
  fee_service_rate?: string | undefined
  last_fee_service_request_ts?: string | undefined
  min_fee_service_rate?: string | undefined
}

export type DaoPhaseEnum = 'DAO_PHASE_UNDEFINED' | 'DAO_PHASE_PROPOSAL' | 'DAO_PHASE_BREAK1' | 'DAO_PHASE_BLIND_VOTE' | 'DAO_PHASE_BREAK2' | 'DAO_PHASE_VOTE_REVEAL' | 'DAO_PHASE_BREAK3' | 'DAO_PHASE_RESULT'

export interface CycleInfo {
  cycle_index?: number | undefined
  height_of_first_block?: number | undefined
  height_of_last_block?: number | undefined
  duration?: number | undefined
}

export type GetProposalsRequest_Filter = 'ACTIVE_OR_MY_UNCONFIRMED' | 'MY' | 'ALL' | 'FOR_CYCLE'

export interface ProposalInfo {
  tx_id?: string | undefined
  proposal_type?: string | undefined
  name?: string | undefined
  link?: string | undefined
  tx_block_height?: string | undefined
  version?: string | undefined
  creation_date?: string | undefined
  requested_bsq?: string | undefined
  param?: string | undefined
  param_value?: string | undefined
  bonded_role_type?: string | undefined
  lockup_tx_id?: string | undefined
  asset_code?: string | undefined
  burning_man_receiver_address?: string | undefined
}

export interface BallotInfo {
  proposal?: ProposalInfo | null | undefined
  vote?: string | undefined
  has_vote?: boolean | undefined
  vote_accept?: boolean | undefined
}

export interface MyVoteInfo {
  date?: string | undefined
  blind_vote_tx_id?: string | undefined
  reveal_tx_id?: string | undefined
  stake?: string | undefined
  cycle_index?: number | undefined
}

export interface EvaluatedProposalInfo {
  proposal?: ProposalInfo | null | undefined
  is_accepted?: boolean | undefined
  required_quorum?: string | undefined
  required_threshold?: string | undefined
  stake_of_all_votes?: string | undefined
  num_accepted_votes?: string | undefined
  num_rejected_votes?: string | undefined
  num_ignored_votes?: string | undefined
}

export interface BondedRoleInfo {
  bonded_role_type?: string | undefined
  name?: string | undefined
  link?: string | undefined
  is_accepted?: boolean | undefined
  required_bond?: string | undefined
  role_uid?: string | undefined
  lockup_tx_id?: string | undefined
  bond_state?: string | undefined
}

export interface TradeCurrency {
  code?: string | undefined
  name?: string | undefined
  crypto_currency?: CryptoCurrency | undefined
  fiat_currency?: FiatCurrency | undefined
}

export interface PaymentAccountPayload {
  id?: string | undefined
  payment_method_id?: string | undefined
  max_trade_period?: string | undefined
  ali_pay_account_payload?: AliPayAccountPayload | undefined
  chase_quick_pay_account_payload?: ChaseQuickPayAccountPayload | undefined
  clear_xchange_account_payload?: ClearXchangeAccountPayload | undefined
  country_based_payment_account_payload?: CountryBasedPaymentAccountPayload | undefined
  crypto_currency_account_payload?: CryptoCurrencyAccountPayload | undefined
  faster_payments_account_payload?: FasterPaymentsAccountPayload | undefined
  interac_e_transfer_account_payload?: InteracETransferAccountPayload | undefined
  o_k_pay_account_payload?: OKPayAccountPayload | undefined
  perfect_money_account_payload?: PerfectMoneyAccountPayload | undefined
  swish_account_payload?: SwishAccountPayload | undefined
  u_s_postal_money_order_account_payload?: USPostalMoneyOrderAccountPayload | undefined
  uphold_account_payload?: UpholdAccountPayload | undefined
  cash_app_account_payload?: CashAppAccountPayload | undefined
  money_beam_account_payload?: MoneyBeamAccountPayload | undefined
  venmo_account_payload?: VenmoAccountPayload | undefined
  popmoney_account_payload?: PopmoneyAccountPayload | undefined
  revolut_account_payload?: RevolutAccountPayload | undefined
  we_chat_pay_account_payload?: WeChatPayAccountPayload | undefined
  money_gram_account_payload?: MoneyGramAccountPayload | undefined
  hal_cash_account_payload?: HalCashAccountPayload | undefined
  prompt_pay_account_payload?: PromptPayAccountPayload | undefined
  advanced_cash_account_payload?: AdvancedCashAccountPayload | undefined
  instant_crypto_currency_account_payload?: InstantCryptoCurrencyAccountPayload | undefined
  japan_bank_account_payload?: JapanBankAccountPayload | undefined
  Transferwise_account_payload?: TransferwiseAccountPayload | undefined
  australia_payid_payload?: AustraliaPayidPayload | undefined
  amazon_gift_card_account_payload?: AmazonGiftCardAccountPayload | undefined
  cash_by_mail_account_payload?: CashByMailAccountPayload | undefined
  capitual_account_payload?: CapitualAccountPayload | undefined
  Paysera_account_payload?: PayseraAccountPayload | undefined
  Paxum_account_payload?: PaxumAccountPayload | undefined
  swift_account_payload?: SwiftAccountPayload | undefined
  cel_pay_account_payload?: CelPayAccountPayload | undefined
  monese_account_payload?: MoneseAccountPayload | undefined
  verse_account_payload?: VerseAccountPayload | undefined
  bsq_swap_account_payload?: BsqSwapAccountPayload | undefined
  sbp_account_payload?: SbpAccountPayload | undefined
  stable_coin_account_payload?: StableCoinAccountPayload | undefined
  custom_payment_method_account_payload?: CustomPaymentMethodAccountPayload | undefined
  exclude_from_json_data?: Record<string, string> | undefined
}

export interface ContractInfo {
  buyer_node_address?: string | undefined
  seller_node_address?: string | undefined
  mediator_node_address?: string | undefined
  refund_agent_node_address?: string | undefined
  is_buyer_maker_and_seller_taker?: boolean | undefined
  maker_account_id?: string | undefined
  taker_account_id?: string | undefined
  maker_payment_account_payload?: PaymentAccountPayloadInfo | null | undefined
  taker_payment_account_payload?: PaymentAccountPayloadInfo | null | undefined
  maker_payout_address_string?: string | undefined
  taker_payout_address_string?: string | undefined
  lock_time?: string | undefined
}

export interface BsqSwapTradeInfo {
  tx_id?: string | undefined
  bsq_trade_amount?: string | undefined
  btc_trade_amount?: string | undefined
  bsq_maker_trade_fee?: string | undefined
  bsq_taker_trade_fee?: string | undefined
  tx_fee_per_vbyte?: string | undefined
  maker_bsq_address?: string | undefined
  maker_btc_address?: string | undefined
  taker_bsq_address?: string | undefined
  taker_btc_address?: string | undefined
  num_confirmations?: string | undefined
  error_message?: string | undefined
  payout?: string | undefined
  swap_peer_payout?: string | undefined
}

export type AvailabilityResult = 'PB_ERROR' | 'UNKNOWN_FAILURE' | 'AVAILABLE' | 'OFFER_TAKEN' | 'PRICE_OUT_OF_TOLERANCE' | 'MARKET_PRICE_NOT_AVAILABLE' | 'NO_ARBITRATORS' | 'NO_MEDIATORS' | 'USER_IGNORED' | 'MISSING_MANDATORY_CAPABILITY' | 'NO_REFUND_AGENTS' | 'UNCONF_TX_LIMIT_HIT' | 'MAKER_DENIED_API_USER' | 'PRICE_CHECK_FAILED' | 'INVALID_SNAPSHOT_HEIGHT'

export interface BsqBalanceInfo {
  available_confirmed_balance?: string | undefined
  unverified_balance?: string | undefined
  unconfirmed_change_balance?: string | undefined
  locked_for_voting_balance?: string | undefined
  lockup_bonds_balance?: string | undefined
  unlocking_bonds_balance?: string | undefined
}

export interface BtcBalanceInfo {
  available_balance?: string | undefined
  reserved_balance?: string | undefined
  total_available_balance?: string | undefined
  locked_balance?: string | undefined
}

export interface CryptoCurrency {
  is_asset?: boolean | undefined
}

export interface FiatCurrency {
  currency?: Currency | null | undefined
}

export interface AliPayAccountPayload {
  account_nr?: string | undefined
}

export interface ChaseQuickPayAccountPayload {
  email?: string | undefined
  holder_name?: string | undefined
}

export interface ClearXchangeAccountPayload {
  holder_name?: string | undefined
  email_or_mobile_nr?: string | undefined
}

export interface CountryBasedPaymentAccountPayload {
  countryCode?: string | undefined
  bank_account_payload?: BankAccountPayload | undefined
  cash_deposit_account_payload?: CashDepositAccountPayload | undefined
  sepa_account_payload?: SepaAccountPayload | undefined
  western_union_account_payload?: WesternUnionAccountPayload | undefined
  sepa_instant_account_payload?: SepaInstantAccountPayload | undefined
  f2f_account_payload?: F2FAccountPayload | undefined
  upi_account_payload?: UpiAccountPayload | undefined
  paytm_account_payload?: PaytmAccountPayload | undefined
  ifsc_based_account_payload?: IfscBasedAccountPayload | undefined
  nequi_account_payload?: NequiAccountPayload | undefined
  bizum_account_payload?: BizumAccountPayload | undefined
  pix_account_payload?: PixAccountPayload | undefined
  satispay_account_payload?: SatispayAccountPayload | undefined
  strike_account_payload?: StrikeAccountPayload | undefined
  tikkie_account_payload?: TikkieAccountPayload | undefined
  transferwise_usd_account_payload?: TransferwiseUsdAccountPayload | undefined
  mercado_pago_account_payload?: MercadoPagoAccountPayload | undefined
}

export interface CryptoCurrencyAccountPayload {
  address?: string | undefined
}

export interface FasterPaymentsAccountPayload {
  sort_code?: string | undefined
  account_nr?: string | undefined
  email?: string | undefined
}

export interface InteracETransferAccountPayload {
  email?: string | undefined
  holder_name?: string | undefined
  question?: string | undefined
  answer?: string | undefined
}

export interface OKPayAccountPayload {
  account_nr?: string | undefined
}

export interface PerfectMoneyAccountPayload {
  account_nr?: string | undefined
}

export interface SwishAccountPayload {
  mobile_nr?: string | undefined
  holder_name?: string | undefined
}

export interface USPostalMoneyOrderAccountPayload {
  postal_address?: string | undefined
  holder_name?: string | undefined
}

export interface UpholdAccountPayload {
  account_id?: string | undefined
  account_owner?: string | undefined
}

export interface CashAppAccountPayload {
  cash_tag?: string | undefined
}

export interface MoneyBeamAccountPayload {
  account_id?: string | undefined
}

export interface VenmoAccountPayload {
  venmo_user_name?: string | undefined
  holder_name?: string | undefined
}

export interface PopmoneyAccountPayload {
  account_id?: string | undefined
  holder_name?: string | undefined
}

export interface RevolutAccountPayload {
  account_id?: string | undefined
  user_name?: string | undefined
}

export interface WeChatPayAccountPayload {
  account_nr?: string | undefined
}

export interface MoneyGramAccountPayload {
  holder_name?: string | undefined
  country_code?: string | undefined
  state?: string | undefined
  email?: string | undefined
}

export interface HalCashAccountPayload {
  mobile_nr?: string | undefined
}

export interface PromptPayAccountPayload {
  prompt_pay_id?: string | undefined
}

export interface AdvancedCashAccountPayload {
  account_nr?: string | undefined
}

export interface InstantCryptoCurrencyAccountPayload {
  address?: string | undefined
}

export interface JapanBankAccountPayload {
  bank_name?: string | undefined
  bank_code?: string | undefined
  bank_branch_name?: string | undefined
  bank_branch_code?: string | undefined
  bank_account_type?: string | undefined
  bank_account_name?: string | undefined
  bank_account_number?: string | undefined
}

export interface TransferwiseAccountPayload {
  email?: string | undefined
}

export interface AustraliaPayidPayload {
  bank_account_name?: string | undefined
  payid?: string | undefined
}

export interface AmazonGiftCardAccountPayload {
  email_or_mobile_nr?: string | undefined
  country_code?: string | undefined
}

export interface CashByMailAccountPayload {
  postal_address?: string | undefined
  contact?: string | undefined
  extra_info?: string | undefined
}

export interface CapitualAccountPayload {
  account_nr?: string | undefined
}

export interface PayseraAccountPayload {
  email?: string | undefined
}

export interface PaxumAccountPayload {
  email?: string | undefined
}

export interface SwiftAccountPayload {
  beneficiary_name?: string | undefined
  beneficiary_account_nr?: string | undefined
  beneficiary_address?: string | undefined
  beneficiary_city?: string | undefined
  beneficiary_phone?: string | undefined
  special_instructions?: string | undefined
  bank_swift_code?: string | undefined
  bank_country_code?: string | undefined
  bank_name?: string | undefined
  bank_branch?: string | undefined
  bank_address?: string | undefined
  intermediary_swift_code?: string | undefined
  intermediary_country_code?: string | undefined
  intermediary_name?: string | undefined
  intermediary_branch?: string | undefined
  intermediary_address?: string | undefined
}

export interface CelPayAccountPayload {
  email?: string | undefined
}

export interface MoneseAccountPayload {
  mobile_nr?: string | undefined
  holder_name?: string | undefined
}

export interface VerseAccountPayload {
  holder_name?: string | undefined
}

export interface BsqSwapAccountPayload {
}

export interface SbpAccountPayload {
  holder_name?: string | undefined
  mobile_number?: string | undefined
  bank_name?: string | undefined
}

export interface StableCoinAccountPayload {
  address?: string | undefined
}

export interface CustomPaymentMethodAccountPayload {
  payment_method_name?: string | undefined
  account_data?: string | undefined
}

export interface PaymentAccountPayloadInfo {
  id?: string | undefined
  payment_method_id?: string | undefined
  address?: string | undefined
  payment_details?: string | undefined
}

export interface Currency {
  currency_code?: string | undefined
}

export interface BankAccountPayload {
  holder_name?: string | undefined
  bank_name?: string | undefined
  bank_id?: string | undefined
  branch_id?: string | undefined
  account_nr?: string | undefined
  account_type?: string | undefined
  holder_tax_id?: string | undefined
  email?: string | undefined
  national_bank_account_payload?: NationalBankAccountPayload | undefined
  same_bank_accont_payload?: SameBankAccountPayload | undefined
  specific_banks_account_payload?: SpecificBanksAccountPayload | undefined
  ach_transfer_account_payload?: AchTransferAccountPayload | undefined
  domestic_wire_transfer_account_payload?: DomesticWireTransferAccountPayload | undefined
  national_account_id?: string | undefined
}

export interface CashDepositAccountPayload {
  holder_name?: string | undefined
  holder_email?: string | undefined
  bank_name?: string | undefined
  bank_id?: string | undefined
  branch_id?: string | undefined
  account_nr?: string | undefined
  account_type?: string | undefined
  requirements?: string | undefined
  holder_tax_id?: string | undefined
  national_account_id?: string | undefined
}

export interface SepaAccountPayload {
  holder_name?: string | undefined
  iban?: string | undefined
  bic?: string | undefined
  email?: string | undefined
  accepted_country_codes?: Array<string> | undefined
}

export interface WesternUnionAccountPayload {
  holder_name?: string | undefined
  city?: string | undefined
  state?: string | undefined
  email?: string | undefined
}

export interface SepaInstantAccountPayload {
  holder_name?: string | undefined
  iban?: string | undefined
  bic?: string | undefined
  accepted_country_codes?: Array<string> | undefined
}

export interface F2FAccountPayload {
  contact?: string | undefined
  city?: string | undefined
  extra_info?: string | undefined
}

export interface UpiAccountPayload {
  virtual_payment_address?: string | undefined
}

export interface PaytmAccountPayload {
  email_or_mobile_nr?: string | undefined
}

export interface IfscBasedAccountPayload {
  holder_name?: string | undefined
  account_nr?: string | undefined
  ifsc?: string | undefined
  neft_account_payload?: NeftAccountPayload | undefined
  rtgs_account_payload?: RtgsAccountPayload | undefined
  imps_account_payload?: ImpsAccountPayload | undefined
}

export interface NequiAccountPayload {
  mobile_nr?: string | undefined
}

export interface BizumAccountPayload {
  mobile_nr?: string | undefined
}

export interface PixAccountPayload {
  pix_key?: string | undefined
}

export interface SatispayAccountPayload {
  mobile_nr?: string | undefined
  holder_name?: string | undefined
}

export interface StrikeAccountPayload {
  holder_name?: string | undefined
}

export interface TikkieAccountPayload {
  iban?: string | undefined
}

export interface TransferwiseUsdAccountPayload {
  email?: string | undefined
  holder_name?: string | undefined
  beneficiary_address?: string | undefined
}

export interface MercadoPagoAccountPayload {
  holder_name?: string | undefined
  holder_id?: string | undefined
}

export interface NationalBankAccountPayload {
}

export interface SameBankAccountPayload {
}

export interface SpecificBanksAccountPayload {
  accepted_banks?: Array<string> | undefined
}

export interface AchTransferAccountPayload {
  holder_address?: string | undefined
}

export interface DomesticWireTransferAccountPayload {
  holder_address?: string | undefined
}

export interface NeftAccountPayload {
}

export interface RtgsAccountPayload {
}

export interface ImpsAccountPayload {
}

export class Bisq {
  constructor(options: BisqOptions)

  /** Release all instantiated gRPC clients. Idempotent. */
  close(): void

  readonly disputeAgents: DisputeAgentsService
  readonly help: HelpService
  readonly offers: OffersService
  readonly paymentAccounts: PaymentAccountsService
  readonly price: PriceService
  readonly shutdownServer: ShutdownServerService
  readonly trades: TradesService
  readonly wallets: WalletsService
  readonly getVersion: GetVersionService
  readonly dao: DaoService
}

export default Bisq
