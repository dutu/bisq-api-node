// SPDX-License-Identifier: MIT

import BisqDefault, {
  Bisq,
  type BisqOptions,
  type DaoService,
  type DisputeAgentsService,
  type GetOfferReply,
  type GetVersionService,
  type HelpService,
  type OffersService,
  type PaymentAccountsService,
  type PriceService,
  type ShutdownServerService,
  type TakeOfferRequest,
  type TakeOfferReply,
  type TradesService,
  type WalletsService,
} from 'bisq-api-node'

const options: BisqOptions = {
  ipAddress: '127.0.0.1:50051',
  password: 'fixture-password',
  timeout: 10_000,
}
const client: Bisq = new BisqDefault(options)
const named: Bisq = new Bisq({ ...options, timeout: undefined })
const disputeAgents: DisputeAgentsService = client.disputeAgents
const help: HelpService = client.help
const offers: OffersService = client.offers
const paymentAccounts: PaymentAccountsService = client.paymentAccounts
const price: PriceService = client.price
const shutdownServer: ShutdownServerService = client.shutdownServer
const trades: TradesService = named.trades
const wallets: WalletsService = named.wallets
const getVersion: GetVersionService = named.getVersion
const dao: DaoService = named.dao

const offerReply: GetOfferReply = await offers.getOffer({
  id: 'fixture-offer',
  offer_payload_hash: 'fixture-hash',
})
const offerAmount: string | undefined = offerReply.offer?.amount
const offerHash: string | undefined = offerReply.offer?.offer_payload_hash
const category: 'UNKNOWN' | 'FIAT' | 'ALTCOIN' | 'BSQ_SWAP' | undefined =
  (await client.offers.getOfferCategory({ id: 'fixture-offer' })).offer_category

const takeRequest: TakeOfferRequest = {
  offer_id: 'fixture-offer',
  payment_account_id: 'fixture-account',
  taker_fee_currency_code: 'BSQ',
  amount: '10000000',
  offer_payload_hash: 'fixture-hash',
}
const takeReply: TakeOfferReply = await trades.takeOfferByHash(takeRequest)
const tradeAmount: string | undefined = takeReply.trade?.offer?.amount
const nullableOfferReply: GetOfferReply = { offer: null }
const nullableTakeReply: TakeOfferReply = {
  trade: { contract: null },
  failure_reason: null,
}

const directTakeReply: TakeOfferReply = await trades.takeOffer(takeRequest)
const version = await client.getVersion.getVersion()
const network = await client.wallets.getNetwork()
client.close()
client.close()

type Assert<Condition extends true> = Condition
type ServiceProperty =
  | 'disputeAgents'
  | 'help'
  | 'offers'
  | 'paymentAccounts'
  | 'price'
  | 'shutdownServer'
  | 'trades'
  | 'wallets'
  | 'getVersion'
  | 'dao'
type ServicesAreNotFlattened = Assert<
  [Exclude<keyof Bisq, ServiceProperty | 'close'>] extends [never] ? true : false
>
const servicesAreNotFlattened: ServicesAreNotFlattened = true

// @ts-expect-error ipAddress is required
new Bisq({ password: 'fixture-password' })
// @ts-expect-error timeout is a number
new Bisq({ ...options, timeout: '10000' })
// @ts-expect-error runtime parameter validation uses protobuf field names
await client.offers.getOffer({ offerPayloadHash: 'fixture-hash' })
// @ts-expect-error protobuf uint64 values are strings
await client.trades.takeOfferByHash({ ...takeRequest, amount: 10_000_000 })
// @ts-expect-error services are not flattened onto the Bisq class
client.takeOfferByHash(takeRequest)

void [
  offerAmount,
  offerHash,
  category,
  tradeAmount,
  nullableOfferReply,
  nullableTakeReply,
  directTakeReply,
  version.version,
  network.network,
  disputeAgents,
  help,
  offers,
  paymentAccounts,
  price,
  shutdownServer,
  trades,
  wallets,
  getVersion,
  dao,
  servicesAreNotFlattened,
]
