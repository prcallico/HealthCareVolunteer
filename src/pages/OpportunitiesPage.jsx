import { useMemo, useCallback, useId } from 'react';
import { useSearchParams }            from 'react-router-dom';
import PageMeta                        from '../components/seo/PageMeta';
import PageHero                        from '../components/layout/PageHero';
import OpportunityCard                 from '../components/ui/OpportunityCard';
import CTASection                      from '../components/ui/CTASection';
import { useLang }                     from '../hooks/useLang';
import {

  opportunities,
  opportunityCategories,
  opportunityCountries,
} from '../data/opportunities';

const DURATIONS = ['', '< 1 week', '1 week', '2 weeks', '1 month', 'Ongoing'];
const SORT_OPTS = [
  { value: 'featured', label: 'Featured First' },
  { value: 'soonest',  label: 'Soonest'        },
  { value: 'az',       label: 'A → Z'          },
];


// ── Filter bar ────────────────────────────────────────────────
function FilterBar({ filters, onChange, onClear, resultCount, tx }) {
  const opp    = tx.opportunities;
  const formId = useId();
  const hasAny = filters.q || filters.category || filters.country || filters.duration;

  return (
    <div
      className="sticky top-16 z-30 py-4 px-6 md:px-12 lg:px-16"
      style={{ background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(41,171,226,0.14)', boxShadow: '0 2px 16px rgba(41,171,226,0.07)' }}
      role="search"
      aria-label="Filter opportunities"
    >
      <div className="max-w-screen-xl mx-auto">
        <div className="flex flex-wrap gap-3 items-center">

          {/* Search */}
          <div className="relative flex-1 min-w-[200px]">
            <label htmlFor={`${formId}-q`} className="sr-only">{opp.search}</label>
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-muted text-sm" aria-hidden="true">🔍</span>
            <input
              id={`${formId}-q`}
              type="search"
              placeholder={opp.search}
              value={filters.q}
              onChange={e => onChange('q', e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-full text-sm text-brand-text placeholder-brand-muted/60 outline-none transition-all duration-200"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white' }}
              aria-label={opp.search}
            />
          </div>

          {/* Category */}
          <div>
            <label htmlFor={`${formId}-cat`} className="sr-only">Filter by category</label>
            <select
              id={`${formId}-cat`}
              value={filters.category}
              onChange={e => onChange('category', e.target.value)}
              className="px-4 py-2.5 rounded-full text-sm text-brand-text outline-none appearance-none cursor-pointer"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white', paddingRight: '2rem' }}
              aria-label="Filter by category"
            >
              <option value="">{opp.filterCategory}</option>
              {opportunityCategories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Country */}
          <div>
            <label htmlFor={`${formId}-cty`} className="sr-only">Filter by country</label>
            <select
              id={`${formId}-cty`}
              value={filters.country}
              onChange={e => onChange('country', e.target.value)}
              className="px-4 py-2.5 rounded-full text-sm text-brand-text outline-none appearance-none cursor-pointer"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white', paddingRight: '2rem' }}
              aria-label="Filter by country"
            >
              <option value="">{opp.filterCountry}</option>
              {opportunityCountries.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Duration */}
          <div>
            <label htmlFor={`${formId}-dur`} className="sr-only">Filter by duration</label>
            <select
              id={`${formId}-dur`}
              value={filters.duration}
              onChange={e => onChange('duration', e.target.value)}
              className="px-4 py-2.5 rounded-full text-sm text-brand-text outline-none appearance-none cursor-pointer"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white', paddingRight: '2rem' }}
              aria-label="Filter by duration"
            >
              {DURATIONS.map(d => <option key={d} value={d}>{d || opp.filterDuration}</option>)}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label htmlFor={`${formId}-sort`} className="sr-only">{opp.sortBy}</label>
            <select
              id={`${formId}-sort`}
              value={filters.sort}
              onChange={e => onChange('sort', e.target.value)}
              className="px-4 py-2.5 rounded-full text-sm text-brand-text outline-none appearance-none cursor-pointer"
              style={{ border: '1px solid rgba(41,171,226,0.22)', background: 'white', paddingRight: '2rem' }}
              aria-label={opp.sortBy}
            >
              {SORT_OPTS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {/* Clear */}
          {hasAny && (
            <button
              onClick={onClear}
              className="px-4 py-2.5 rounded-full text-sm font-semibold text-coral transition-all duration-200 hover:bg-red-50"
              style={{ border: '1px solid rgba(212,64,53,0.25)' }}
              aria-label="Clear all filters"
            >
              {opp.clearFilters} ✕
            </button>
          )}

          {/* Result count */}
          <p className="ml-auto text-xs text-brand-muted hidden md:block" aria-live="polite" aria-atomic="true">
            {resultCount} {resultCount === 1 ? 'result' : 'results'}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Active filter chips ────────────────────────────────────────
function FilterChips({ filters, onChange }) {
  const chips = [
    filters.category && { key: 'category', label: filters.category },
    filters.country  && { key: 'country',  label: filters.country  },
    filters.duration && { key: 'duration',  label: filters.duration },
  ].filter(Boolean);

  if (!chips.length) return null;
  return (
    <div className="flex flex-wrap gap-2 mt-4" role="list" aria-label="Active filters">
      {chips.map(chip => (
        <button
          key={chip.key}
          role="listitem"
          onClick={() => onChange(chip.key, '')}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-mint"
          style={{ background: 'rgba(41,171,226,0.09)', border: '1px solid rgba(41,171,226,0.25)' }}
          aria-label={`Remove filter: ${chip.label}`}
        >
          {chip.label}
          <span aria-hidden="true">✕</span>
        </button>
      ))}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function OpportunitiesPage() {
  const { tx }         = useLang();
  const opp            = tx.opportunities;
  const [searchParams, setSearchParams] = useSearchParams();

  // ── Filter state (URL-synced) ──────────────────
  const filters = {
    q:        searchParams.get('q')        || '',
    category: searchParams.get('category') || '',
    country:  searchParams.get('country')  || '',
    duration: searchParams.get('duration') || '',
    sort:     searchParams.get('sort')     || 'featured',
  };

  const updateFilter = useCallback((key, value) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else       next.delete(key);
      return next;
    }, { replace: true });
  }, [setSearchParams]);

  const clearFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const debouncedQ = filters.q; // debounce optional — keeping simple for now

  // ── Filtered + sorted results ──────────────────
  const results = useMemo(() => {
    let list = [...opportunities];

    if (debouncedQ) {
      const q = debouncedQ.toLowerCase();
      list = list.filter(o =>
        o.title.toLowerCase().includes(q)        ||
        o.organization.toLowerCase().includes(q) ||
        o.location.toLowerCase().includes(q)     ||
        o.roles?.some(r => r.toLowerCase().includes(q))
      );
    }
    if (filters.category) list = list.filter(o => o.category === filters.category);
    if (filters.country)  list = list.filter(o => o.country  === filters.country);
    if (filters.duration) list = list.filter(o => o.duration === filters.duration);

    // Sort
    switch (filters.sort) {
      case 'featured': list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
      case 'soonest':  list.sort((a, b) => a.dates?.localeCompare(b.dates ?? '') ?? 0);   break;
      case 'az':       list.sort((a, b) => a.title.localeCompare(b.title));                break;
    }

    return list;
  }, [debouncedQ, filters.category, filters.country, filters.duration, filters.sort]);

  return (
    <>
      <PageMeta
        title="Volunteer Opportunities"
        description="Browse vetted healthcare volunteer opportunities worldwide. Medical missions, dental outreach, public health education, and more."
        canonical="/opportunities"
      />

      <PageHero
        badge="Browse Opportunities"
        title={opp.title}
        subtitle={opp.subtitle}
        ctas={[{ label: 'Post an Opportunity', href: '/organizations' }]}
      />

      <FilterBar
        filters={filters}
        onChange={updateFilter}
        onClear={clearFilters}
        resultCount={results.length}
        tx={tx}
      />

      {/* Results */}
      <section
        className="py-12 px-6 md:px-12 lg:px-16"
        aria-label={`Opportunities — ${results.length} results`}
      >
        <div className="max-w-screen-xl mx-auto">
          {/* Active chips */}
          <FilterChips filters={filters} onChange={updateFilter} />

          {/* Mobile result count */}
          <p className="text-xs text-brand-muted mt-4 mb-6 md:hidden" aria-live="polite">
            {results.length} {results.length === 1 ? 'result' : 'results'}
          </p>

          {results.length > 0 ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              role="list"
              aria-label="Volunteer opportunities"
            >
              {results.map(o => (
                <div key={o.id} role="listitem">
                  <OpportunityCard opp={o} />
                </div>
              ))}
            </div>
          ) : (
            <div
              className="text-center py-20"
              role="status"
              aria-live="polite"
            >
              <div className="text-5xl mb-4" aria-hidden="true">🔍</div>
              <h2 className="font-display text-xl text-brand-text mb-2">{opp.noResults}</h2>
              <p className="text-sm text-brand-muted mb-6" style={{ fontWeight: 300 }}>{opp.noResultsHint}</p>
              <button onClick={clearFilters} className="btn-outline">{opp.clearFilters}</button>
            </div>
          )}
        </div>
      </section>

      {/* Org CTA */}
      <CTASection
        eyebrow="Partner With Us"
        title="Have a healthcare opportunity to share?"
        subtitle="Organizations can post volunteer placements, medical missions, and public health projects for free."
        primary={{ label: 'Post an Opportunity', href: '/organizations' }}
        secondary={{ label: 'Learn More', href: '/organizations' }}
        variant="dark"
      />
    </>
  );
}