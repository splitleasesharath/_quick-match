import { Listing, Proposal, MatchHeuristics, DateRange } from '@/types';

/**
 * Compute all match heuristics for a candidate listing against a proposal
 */
export function computeMatchHeuristics(
  listing: Listing,
  proposal: Proposal
): MatchHeuristics {
  return {
    price_drop: checkPriceDrop(listing),
    responsive_landlord: checkResponsiveLandlord(listing),
    duration_match: checkDurationMatch(listing, proposal),
    seven_nights_possible: checkSevenNightsPossible(listing),
    close_in_price: checkCloseInPrice(listing, proposal),
    overlapping_nights: checkOverlappingNights(listing, proposal),
    interesting_borough: checkInterestingBorough(listing, proposal),
  };
}

/**
 * Calculate overall match score based on heuristics
 * Higher score = better match
 */
export function calculateMatchScore(heuristics: MatchHeuristics): number {
  const weights = {
    price_drop: 10,
    responsive_landlord: 15,
    duration_match: 20,
    seven_nights_possible: 10,
    close_in_price: 20,
    overlapping_nights: 15,
    interesting_borough: 10,
  };

  let score = 0;
  if (heuristics.price_drop) score += weights.price_drop;
  if (heuristics.responsive_landlord) score += weights.responsive_landlord;
  if (heuristics.duration_match) score += weights.duration_match;
  if (heuristics.seven_nights_possible) score += weights.seven_nights_possible;
  if (heuristics.close_in_price) score += weights.close_in_price;
  if (heuristics.overlapping_nights) score += weights.overlapping_nights;
  if (heuristics.interesting_borough) score += weights.interesting_borough;

  return score;
}

/**
 * Check if listing has a price drop
 * Logic: Listing's current price < Listing's previous price
 */
function checkPriceDrop(listing: Listing): boolean {
  if (!listing.previous_price) return false;
  return listing.price_per_stay < listing.previous_price;
}

/**
 * Check if landlord is responsive
 * Logic: Host's response_rate >= 90% OR average_response_time < 24 hours
 */
function checkResponsiveLandlord(listing: Listing): boolean {
  const hasGoodResponseRate = (listing.host.response_rate ?? 0) >= 90;
  const hasQuickResponseTime = (listing.host.average_response_time ?? Infinity) < 24;
  return hasGoodResponseRate || hasQuickResponseTime;
}

/**
 * Check if listing duration matches proposal
 * Logic: ABS(Listing.default_nights - Proposal.Nights) <= 1
 */
function checkDurationMatch(listing: Listing, proposal: Proposal): boolean {
  const nightsDifference = Math.abs(
    listing.default_min_nights - proposal.nights_selected
  );
  return nightsDifference <= 1;
}

/**
 * Check if 7 nights stay is possible
 * Logic: Listing.min_nights <= 7 AND Listing.max_nights >= 7
 */
function checkSevenNightsPossible(listing: Listing): boolean {
  const minNightsOk = listing.default_min_nights <= 7;
  const maxNightsOk = !listing.max_nights || listing.max_nights >= 7;
  return minNightsOk && maxNightsOk;
}

/**
 * Check if listing price is close to proposal listing price
 * Logic: Within 15% price range
 */
function checkCloseInPrice(listing: Listing, proposal: Proposal): boolean {
  const proposalPrice = proposal.listing.price_per_stay;
  const priceDifference = Math.abs(listing.price_per_stay - proposalPrice);
  const percentageDifference = priceDifference / proposalPrice;
  return percentageDifference <= 0.15;
}

/**
 * Check if listing has overlapping nights with proposal
 * Logic: Listing available dates overlap with Proposal requested dates
 */
function checkOverlappingNights(listing: Listing, proposal: Proposal): boolean {
  if (!listing.availability || listing.availability.length === 0) {
    return true; // Assume available if no availability data
  }

  const proposalStart = new Date(proposal.move_in_range.start);
  const proposalEnd = new Date(proposal.move_in_range.end);

  return listing.availability.some((range) => {
    const availStart = new Date(range.start);
    const availEnd = new Date(range.end);

    // Check if there's any overlap
    return availStart <= proposalEnd && availEnd >= proposalStart;
  });
}

/**
 * Check if borough is interesting
 * Logic: Listing.Borough in list of interesting boroughs
 */
function checkInterestingBorough(listing: Listing, proposal: Proposal): boolean {
  const interestingBoroughs = [
    'Manhattan',
    'Brooklyn',
    'Queens',
    'Bronx',
    'Staten Island',
  ];

  // Check if listing borough is in interesting list
  const isInInterestingList = interestingBoroughs.includes(listing.borough);

  // Check if it matches proposal's borough
  const matchesProposalBorough = listing.borough === proposal.listing.borough;

  return isInInterestingList || matchesProposalBorough;
}

/**
 * Sort candidate listings by match score
 */
export function sortByMatchScore(
  listings: Array<{ listing: Listing; heuristics: MatchHeuristics; score: number }>
): typeof listings {
  return listings.sort((a, b) => {
    // Primary sort by score
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    // Secondary sort by price similarity
    return 0;
  });
}
