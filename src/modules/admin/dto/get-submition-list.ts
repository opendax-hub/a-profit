export interface IListingSubmition {
  id: number;
  memberId: string;
  name: string;
  contact: string;
  telegramId: string;
  tokenName: string;
  tokenTicker: string;
  tokenType: string;
  tokenAddress: string;
  website: string;
  explorerAddress: string;
  logoUrl: string;
  coinGekkoUrl: string;
  coinMarketcapUrl: string;
  twitterUrl: string;
  telegramGroup: string;
  discordChannel: string;
  bitcointalkPost: string;
  githubUrl: string;
  apiEndpoint: string;
  otherListed: string;
  selectedMarket: string;
  assetDescription: string;
  status: string;
  createdAt: Date;
  updatedAt: Date;
}
