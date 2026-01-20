import { NextRequest, NextResponse } from 'next/server';
import { CandidateListing, Listing, Proposal } from '@/types';
import {
  computeMatchHeuristics,
  calculateMatchScore,
  sortByMatchScore,
} from '@/lib/matchHeuristics';

/**
 * GET /api/proposals/:id/candidate-listings
 * Search endpoint with filters for candidate listings
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const proposalId = params.id;
    const searchParams = request.nextUrl.searchParams;

    // Parse query parameters
    const filters = {
      same_borough: searchParams.get('same_borough') === 'true',
      min_nights: searchParams.get('min_nights')
        ? parseInt(searchParams.get('min_nights')!)
        : undefined,
      search_text: searchParams.get('search_text') || '',
      page: parseInt(searchParams.get('page') || '1'),
      limit: parseInt(searchParams.get('limit') || '50'),
    };

    // Fetch the proposal first
    const proposal = await fetchProposal(proposalId);
    if (!proposal) {
      return NextResponse.json(
        { error: 'Proposal not found' },
        { status: 404 }
      );
    }

    // Search for candidate listings
    const listings = await searchCandidateListings(proposal, filters);

    // Compute match heuristics and scores for each listing
    const candidateListings: CandidateListing[] = listings.map((listing) => {
      const heuristics = computeMatchHeuristics(listing, proposal);
      const score = calculateMatchScore(heuristics);

      return {
        ...listing,
        match_heuristics: heuristics,
        match_score: score,
      };
    });

    // Sort by match score
    const sorted = candidateListings.sort((a, b) => b.match_score - a.match_score);

    // Apply pagination
    const startIndex = (filters.page - 1) * filters.limit;
    const paginatedListings = sorted.slice(
      startIndex,
      startIndex + filters.limit
    );

    return NextResponse.json({
      listings: paginatedListings,
      total_count: sorted.length,
      page: filters.page,
      limit: filters.limit,
      success: true,
    });
  } catch (error) {
    console.error('Error fetching candidate listings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

/**
 * Fetch proposal from database
 * TODO: Implement actual database query
 */
async function fetchProposal(id: string): Promise<Proposal | null> {
  // Placeholder - implement database query
  return null;
}

/**
 * Search for candidate listings based on filters
 * TODO: Implement actual database query with filters
 */
async function searchCandidateListings(
  proposal: Proposal,
  filters: {
    same_borough: boolean;
    min_nights?: number;
    search_text: string;
    page: number;
    limit: number;
  }
): Promise<Listing[]> {
  // This is a placeholder function
  // In production, this would query your database with filters
  // Example using Supabase:
  //
  // let query = supabase
  //   .from('listings')
  //   .select(`
  //     *,
  //     features_photos(*),
  //     host:users!host_id(*)
  //   `)
  //   .neq('id', proposal.listing.id); // Exclude proposal's current listing
  //
  // // Apply same borough filter
  // if (filters.same_borough) {
  //   query = query.eq('borough', proposal.listing.borough);
  // }
  //
  // // Apply min nights filter
  // if (filters.min_nights) {
  //   query = query.gte('default_min_nights', filters.min_nights);
  // }
  //
  // // Apply search text filter
  // if (filters.search_text) {
  //   query = query.or(`
  //     name.ilike.%${filters.search_text}%,
  //     location.ilike.%${filters.search_text}%,
  //     borough.ilike.%${filters.search_text}%
  //   `);
  // }
  //
  // const { data, error } = await query;
  // if (error) throw error;
  // return data;

  return [];
}
