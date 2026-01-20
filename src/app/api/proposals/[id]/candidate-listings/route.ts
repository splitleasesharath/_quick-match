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
  // MOCK DATA for preview/testing
  // TODO: Replace with actual database query in production

  const mockListings: Listing[] = [
    {
      id: 'listing-002',
      name: 'Modern 1BR in Midtown Manhattan',
      rental_type: '1 Bedroom',
      location: '456 5th Avenue, New York, NY 10018',
      borough: 'Manhattan',
      features_photos: [
        { id: 'photo-3', photo: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800' },
        { id: 'photo-4', photo: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800' },
      ],
      default_min_nights: 7,
      max_nights: 60,
      price_per_stay: 1150,
      previous_price: 1300,
      host: {
        id: 'host-002',
        name_first: 'Mike',
        email: 'mike@example.com',
        response_rate: 98,
        average_response_time: 1.5,
      },
      latitude: 40.7549,
      longitude: -73.9840,
    },
    {
      id: 'listing-003',
      name: 'Spacious Studio Near Times Square',
      rental_type: 'Studio',
      location: '789 Broadway, New York, NY 10003',
      borough: 'Manhattan',
      features_photos: [
        { id: 'photo-5', photo: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800' },
        { id: 'photo-6', photo: 'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800' },
      ],
      default_min_nights: 6,
      max_nights: 30,
      price_per_stay: 1280,
      host: {
        id: 'host-003',
        name_first: 'Sarah',
        email: 'sarah@example.com',
        response_rate: 92,
        average_response_time: 3,
      },
      latitude: 40.7614,
      longitude: -73.9776,
    },
    {
      id: 'listing-004',
      name: 'Charming Brooklyn Heights Apartment',
      rental_type: '1 Bedroom',
      location: '100 Montague Street, Brooklyn, NY 11201',
      borough: 'Brooklyn',
      features_photos: [
        { id: 'photo-7', photo: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800' },
        { id: 'photo-8', photo: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800' },
      ],
      default_min_nights: 7,
      max_nights: 90,
      price_per_stay: 950,
      host: {
        id: 'host-004',
        name_first: 'Tom',
        email: 'tom@example.com',
        response_rate: 88,
        average_response_time: 5,
      },
      latitude: 40.6955,
      longitude: -73.9937,
    },
    {
      id: 'listing-005',
      name: 'Luxury Penthouse Upper East Side',
      rental_type: '2 Bedroom',
      location: '200 East 72nd Street, New York, NY 10021',
      borough: 'Manhattan',
      features_photos: [
        { id: 'photo-9', photo: 'https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=800' },
        { id: 'photo-10', photo: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800' },
      ],
      default_min_nights: 8,
      max_nights: 120,
      price_per_stay: 1100,
      previous_price: 1250,
      host: {
        id: 'host-005',
        name_first: 'Emma',
        email: 'emma@example.com',
        response_rate: 96,
        average_response_time: 2,
      },
      latitude: 40.7686,
      longitude: -73.9588,
    },
  ];

  // Apply filters to mock data
  let filtered = mockListings.filter(listing => listing.id !== proposal.listing.id);

  if (filters.same_borough) {
    filtered = filtered.filter(listing => listing.borough === proposal.listing.borough);
  }

  if (filters.min_nights) {
    filtered = filtered.filter(listing => listing.default_min_nights >= filters.min_nights!);
  }

  if (filters.search_text) {
    const searchLower = filters.search_text.toLowerCase();
    filtered = filtered.filter(listing =>
      listing.name.toLowerCase().includes(searchLower) ||
      listing.location.toLowerCase().includes(searchLower) ||
      listing.borough.toLowerCase().includes(searchLower)
    );
  }

  return filtered;
}
