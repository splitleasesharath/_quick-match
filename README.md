# Quick Match - Split Lease

An internal proposal matching interface for corporate operators to compare guest proposals against alternative listings.

## Features

- **Proposal Summary**: Display complete guest and listing details
- **Candidate Listings Grid**: Show alternative listings with match indicators
- **Advanced Filtering**: Same Borough, minimum nights, keyword search
- **Match Heuristics**:
  - Price drop indicator
  - Responsive landlord badge
  - Duration match
  - Overlapping nights
  - Interesting borough
  - Close in price
  - 7 nights possible
- **Proposal Choice Selection**: Enable detailed review and confirmation
- **Google Maps Integration**: Visual location display for each listing
- **Imgix Image Processing**: Optimized, responsive images

## Technology Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: TailwindCSS
- **Data Fetching**: React Query (TanStack Query)
- **Maps**: Google Maps JavaScript API
- **Images**: Imgix CDN with react-imgix
- **Backend**: Next.js API Routes (placeholder for database integration)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Google Maps API key
- Imgix account (optional for image optimization)
- Database connection (PostgreSQL/Supabase recommended)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/splitleasesharath/_quick-match.git
cd _quick-match
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your API keys and configuration:
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Your Google Maps API key
- `NEXT_PUBLIC_IMGIX_DOMAIN`: Your Imgix domain
- Database connection strings (if using Supabase or PostgreSQL)

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at [http://localhost:8000](http://localhost:8000)

### Build

Build for production:
```bash
npm run build
npm start
```

## Project Structure

```
_quick-match-repo/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── proposals/
│   │   │       └── [id]/
│   │   │           ├── route.ts              # Get proposal
│   │   │           ├── candidate-listings/
│   │   │           │   └── route.ts          # Search listings
│   │   │           └── choice/
│   │   │               └── route.ts          # Save choice
│   │   ├── quick-match/
│   │   │   └── page.tsx                      # Main page
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ProposalSummary.tsx               # Proposal details
│   │   ├── CandidateListingsGrid.tsx         # Listings grid
│   │   ├── ListingCard.tsx                   # Single listing card
│   │   ├── FilterControls.tsx                # Filter UI
│   │   ├── ProposalChoicePanel.tsx           # Selection modal
│   │   └── GoogleMap.tsx                     # Map component
│   ├── hooks/
│   │   ├── useProposal.ts                    # Proposal data hook
│   │   ├── useCandidateListings.ts           # Listings data hook
│   │   └── useProposalChoice.ts              # Choice mutation hook
│   ├── lib/
│   │   └── matchHeuristics.ts                # Match scoring logic
│   └── types/
│       └── index.ts                          # TypeScript types
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Usage

### Accessing the Quick Match Page

Navigate to:
```
/quick-match?proposal=PROPOSAL_ID
```

Replace `PROPOSAL_ID` with the actual proposal identifier.

### Filters

- **Same Borough**: Filter listings to the same borough as the proposal (checked by default)
- **6 nights+**: Show only listings with minimum 6 nights availability (checked by default)
- **Search**: Keyword search across listing name, location, and borough

### Match Heuristics

The system computes match quality based on:

1. **Price Drop** (10 points): Listing price recently decreased
2. **Responsive Landlord** (15 points): Host has >90% response rate or <24hr response time
3. **Duration Match** (20 points): Listing duration within ±1 night of proposal
4. **7 Nights Possible** (10 points): Listing allows 7-night stays
5. **Close in Price** (20 points): Within 15% of proposal listing price
6. **Overlapping Nights** (15 points): Available during requested dates
7. **Interesting Borough** (10 points): Located in high-demand area

**Total Score**: 0-100 points

## Database Integration

The API routes currently contain placeholder functions. To complete the integration:

1. Connect to your database (Supabase recommended)
2. Implement the following functions in API routes:
   - `fetchProposalFromDatabase()` in `src/app/api/proposals/[id]/route.ts`
   - `searchCandidateListings()` in `src/app/api/proposals/[id]/candidate-listings/route.ts`
   - `createProposalChoice()` in `src/app/api/proposals/[id]/choice/route.ts`

Example Supabase integration is provided in code comments.

## TODO

- [ ] Connect to production database
- [ ] Implement authentication/authorization
- [ ] Add unit tests for match heuristics
- [ ] Add integration tests for API endpoints
- [ ] Set up CI/CD pipeline
- [ ] Implement caching layer (Redis)
- [ ] Add analytics tracking
- [ ] Implement notification workflows
- [ ] Add pagination for large result sets
- [ ] Mobile responsive optimization

## Requirements Document

For complete technical specifications, see the requirements document:
`C:\Users\Split Lease\Google Drive\_Agent Context and Tools\SL16\components\_quick-match\Split Lease - Quick Match Page Migration Requirements (1).md`

## License

Private - Split Lease Internal Tool

## Support

For issues or questions, contact the development team.
