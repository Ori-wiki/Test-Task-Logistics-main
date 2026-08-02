import { useQuery } from '@tanstack/react-query';

import { auctionsApi } from '@/shared/api/services';
import { auctionKeys } from './auctionKeys';

export function useAuctionBetStep(auctionUuid: string) {
	return useQuery({
		queryKey: auctionKeys.detail(auctionUuid),
		queryFn: () => auctionsApi.getAuction({ auctionUuid }),
		select: (detail) => detail.trading.price.step,
		staleTime: 30_000,
	});
}
