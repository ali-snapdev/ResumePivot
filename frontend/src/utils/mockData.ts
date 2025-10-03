import { MasterResume, WorkExperience, Tag, ResumeVersion, CoverLetter } from '@/types';

export const FUNCTIONAL_ROLES: Tag[] = [
  { id: '1', type: 'functional_role', value: 'Product Manager', color: 'bg-blue-100 text-blue-800' },
  { id: '2', type: 'functional_role', value: 'Program Manager', color: 'bg-green-100 text-green-800' },
  { id: '3', type: 'functional_role', value: 'Partnerships Manager', color: 'bg-purple-100 text-purple-800' },
  { id: '4', type: 'functional_role', value: 'Operations Manager', color: 'bg-orange-100 text-orange-800' },
  { id: '5', type: 'functional_role', value: 'Strategy Manager', color: 'bg-red-100 text-red-800' },
];

export const INDUSTRY_DOMAINS: Tag[] = [
  { id: '6', type: 'industry_domain', value: 'Fintech', color: 'bg-emerald-100 text-emerald-800' },
  { id: '7', type: 'industry_domain', value: 'Education', color: 'bg-indigo-100 text-indigo-800' },
  { id: '8', type: 'industry_domain', value: 'Healthcare', color: 'bg-pink-100 text-pink-800' },
  { id: '9', type: 'industry_domain', value: 'E-commerce', color: 'bg-yellow-100 text-yellow-800' },
  { id: '10', type: 'industry_domain', value: 'SaaS', color: 'bg-cyan-100 text-cyan-800' },
];

export const ALL_TAGS = [...FUNCTIONAL_ROLES, ...INDUSTRY_DOMAINS];

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  isPremium: boolean;
  thumbnailImage: string;
  styles: {
    primaryColor: string;
    secondaryColor: string;
    fontFamily: string;
    headerStyle: string;
    sectionStyle: string;
    accentColor: string;
  };
}

export const RESUME_TEMPLATES: ResumeTemplate[] = [
  // FREE TEMPLATES (8)
  {
    id: 'modern-blue',
    name: 'Modern Blue',
    description: 'Clean professional design with blue header and modern typography',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iODAiIGZpbGw9IiMyNTYzZWIiLz4KPHRleHQgeD0iMTcwIiB5PSIzMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkpPSE4gRE9FPC90ZXh0Pgo8dGV4dCB4PSIxNzAiIHk9IjUwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjkiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIxMDAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMiIgZmlsbD0iIzI1NjNlYiIvPgo8dGV4dCB4PSIyMCIgeT0iMTIwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMjU2M2ViIj5FWFBFUklFTkNFPC90ZXh0Pgo8cmVjdCB4PSIyMCIgeT0iMTQwIiB3aWR0aD0iNCIgaGVpZ2h0PSI4MCIgZmlsbD0iIzNiODJmNiIvPgo8dGV4dCB4PSIzMCIgeT0iMTU1IiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iOSIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxMTE4MjciPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIyNDAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMiIgZmlsbD0iIzI1NjNlYiIvPgo8dGV4dCB4PSIyMCIgeT0iMjYwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMjU2M2ViIj5FRFVDQVRJT048L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIzNDAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMiIgZmlsbD0iIzI1NjNlYiIvPgo8dGV4dCB4PSIyMCIgeT0iMzYwIiBmb250LWZhbWlseT0iQXJpYWwsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMjU2M2ViIj5TS0lMTFM8L3RleHQ+Cjwvdmc+',
    styles: {
      primaryColor: '#2563eb',
      secondaryColor: '#64748b',
      fontFamily: 'Inter, sans-serif',
      headerStyle: 'centered-banner',
      sectionStyle: 'clean-lines',
      accentColor: '#3b82f6'
    }
  },
  {
    id: 'classic-serif',
    name: 'Classic Serif',
    description: 'Traditional design with serif fonts and elegant typography',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+Cjx0ZXh0IHg9IjE3MCIgeT0iNDAiIGZvbnQtZmFtaWx5PSJHZW9yZ2lhLCBzZXJpZiIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxZjI5MzciIHRleHQtYW5jaG9yPSJtaWRkbGUiPkpPSE4gRE9FPC90ZXh0Pgo8dGV4dCB4PSIxNzAiIHk9IjYwIiBmb250LWZhbWlseT0iR2VvcmdpYSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM2YjcyODAiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxsaW5lIHgxPSIxMDAiIHkxPSI4MCIgeDI9IjI0MCIgeTI9IjgwIiBzdHJva2U9IiMxZjI5MzciIHN0cm9rZS13aWR0aD0iMiIvPgo8dGV4dCB4PSIyMCIgeT0iMTIwIiBmb250LWZhbWlseT0iR2VvcmdpYSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMWYyOTM3Ij5QUk9GRVNTSU9OQUwgRVhQRVJJRU5DRTU8L3RleHQ+CjxsaW5lIHgxPSIyMCIgeTE9IjEzMCIgeDI9IjMyMCIgeTI9IjEzMCIgc3Ryb2tlPSIjMWYyOTM3IiBzdHJva2Utd2lkdGg9IjEiLz4KPHRleHQgeD0iMjAiIHk9IjE2MCIgZm9udC1mYW1pbHk9Ikdlb3JnaWEsIHNlcmlmIiBmb250LXNpemU9IjEwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzExMTgyNyI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHRleHQgeD0iMjAiIHk9IjI2MCIgZm9udC1mYW1pbHk9Ikdlb3JnaWEsIHNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzFmMjkzNyI+RURVU0FUSU9OPC90ZXh0Pgo8bGluZSB4MT0iMjAiIHkxPSIyNzAiIHgyPSIzMjAiIHkyPSIyNzAiIHN0cm9rZT0iIzFmMjkzNyIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjx0ZXh0IHg9IjIwIiB5PSIzNDAiIGZvbnQtZmFtaWx5PSJHZW9yZ2lhLCBzZXJpZiIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxZjI5MzciPkNPUkUgQ09NUEVURU5DSUVTPC90ZXh0Pgo8bGluZSB4MT0iMjAiIHkxPSIzNTAiIHgyPSIzMjAiIHkyPSIzNTAiIHN0cm9rZT0iIzFmMjkzNyIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjwvdmc+',
    styles: {
      primaryColor: '#1f2937',
      secondaryColor: '#6b7280',
      fontFamily: 'Georgia, serif',
      headerStyle: 'centered-traditional',
      sectionStyle: 'underlined',
      accentColor: '#374151'
    }
  },
  {
    id: 'creative-green',
    name: 'Creative Green',
    description: 'Fresh modern design with green accents and creative layout',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIxMDAiIGhlaWdodD0iNDQwIiBmaWxsPSIjMDU5NjY5Ii8+Cjx0ZXh0IHg9IjUwIiB5PSI0MCIgZm9udC1mYW1pbHk9IlBvcHBpbnMsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Sk9ITjwvdGV4dD4KPHR4dCB4PSI1MCIgeT0iNTUiIGZvbnQtZmFtaWx5PSJQb3BwaW5zLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkRPRTwvdGV4dD4KPHR4dCB4PSI1MCIgeT0iODAiIGZvbnQtZmFtaWx5PSJQb3BwaW5zLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjgiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjkiIHRleHQtYW5jaG9yPSJtaWRkbGUiPlByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSIxMjAiIHk9IjQwIiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMwNTk2NjkiPkVYUEVSSUVOQ0U8L3RleHQ+CjxyZWN0IHg9IjExNSIgeT0iNTAiIHdpZHRoPSI0IiBoZWlnaHQ9IjEwMCIgZmlsbD0iIzEwYjk4MSIvPgo8dGV4dCB4PSIxMjUiIHk9IjcwIiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxMTE4MjciPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+Cjx0ZXh0IHg9IjEyMCIgeT0iMjAwIiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMwNTk2NjkiPkVEVUNBVElPTjwvdGV4dD4KPHR4dCB4PSIxMjAiIHk9IjMwMCIgZm9udC1mYW1pbHk9IlBvcHBpbnMsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMDU5NjY5Ij5TS0lMTFM8L3RleHQ+CjxyZWN0IHg9IjEyMCIgeT0iMzIwIiB3aWR0aD0iNjAiIGhlaWdodD0iMTAiIHJ4PSI1IiBmaWxsPSIjMTBiOTgxIi8+CjxyZWN0IHg9IjEyMCIgeT0iMzQwIiB3aWR0aD0iODAiIGhlaWdodD0iMTAiIHJ4PSI1IiBmaWxsPSIjMTBiOTgxIi8+Cjwvdmc+',
    styles: {
      primaryColor: '#059669',
      secondaryColor: '#6b7280',
      fontFamily: 'Poppins, sans-serif',
      headerStyle: 'sidebar-left',
      sectionStyle: 'creative-blocks',
      accentColor: '#10b981'
    }
  },
  {
    id: 'minimal-gray',
    name: 'Minimal Gray',
    description: 'Ultra-clean minimalist design with subtle gray tones',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+Cjx0ZXh0IHg9IjIwIiB5PSI0MCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjI0IiBmb250LXdlaWdodD0iMzAwIiBmaWxsPSIjMTExODI3Ij5Kb2huIERvZTwvdGV4dD4KPHR4dCB4PSIyMCIgeT0iNjAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzZiNzI4MCI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSIyMCIgeT0iMTIwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiM5Y2EzYWYiPkVYUEVSSUVOQ0U8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIxMzAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIxIiBmaWxsPSIjZTVlN2ViIi8+Cjx0ZXh0IHg9IjIwIiB5PSIxNjAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9IjUwMCIgZmlsbD0iIzExMTgyNyI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSIyMCIgeT0iMjYwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiM5Y2EzYWYiPkVEVUNBVElPTjwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjI3MCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjEiIGZpbGw9IiNlNWU3ZWIiLz4KPHR4dCB4PSIyMCIgeT0iMzYwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZvbnQtd2VpZ2h0PSI1MDAiIGZpbGw9IiM5Y2EzYWYiPlNLSUxMUzwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjM3MCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjEiIGZpbGw9IiNlNWU3ZWIiLz4KPC9zdmc+',
    styles: {
      primaryColor: '#111827',
      secondaryColor: '#9ca3af',
      fontFamily: 'Inter, sans-serif',
      headerStyle: 'left-aligned-minimal',
      sectionStyle: 'subtle-dividers',
      accentColor: '#e5e7eb'
    }
  },
  {
    id: 'professional-navy',
    name: 'Professional Navy',
    description: 'Corporate navy design with structured layout',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjMWU0MGFmIi8+Cjx0ZXh0IHg9IjIwIiB5PSI0MCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0id2hpdGUiPkpPSE4gRE9FPC90ZXh0Pgo8dGV4dCB4PSIyMCIgeT0iNjAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOSI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSIyMCIgeT0iODAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI5IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC44Ij5qb2huLmRvZUBlbWFpbC5jb20gfCAoNTU1KSAxMjMtNDU2NzwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjEyMCIgd2lkdGg9IjMwMCIgaGVpZ2h0PSI0IiBmaWxsPSIjMWU0MGFmIi8+Cjx0ZXh0IHg9IjIwIiB5PSIxNTAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxZTQwYWYiPkVYUEVSSUVOQ0U8L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSIxODAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxMTE4MjciPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIyNjAiIHdpZHRoPSIzMDAiIGhlaWdodD0iNCIgZmlsbD0iIzFlNDBhZiIvPgo8dGV4dCB4PSIyMCIgeT0iMjkwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMWU0MGFmIj5FRFVDQVRJT048L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIzNjAiIHdpZHRoPSIzMDAiIGhlaWdodD0iNCIgZmlsbD0iIzFlNDBhZiIvPgo8dGV4dCB4PSIyMCIgeT0iMzkwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMWU0MGFmIj5TS0lMTFM8L3RleHQ+Cjwvdmc+',
    styles: {
      primaryColor: '#1e40af',
      secondaryColor: '#475569',
      fontFamily: 'Inter, sans-serif',
      headerStyle: 'top-banner',
      sectionStyle: 'thick-dividers',
      accentColor: '#3730a3'
    }
  },
  {
    id: 'warm-orange',
    name: 'Warm Orange',
    description: 'Friendly approachable design with warm orange tones',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxjaXJjbGUgY3g9IjUwIiBjeT0iNTAiIHI9IjMwIiBmaWxsPSIjZWE1ODBjIi8+Cjx0ZXh0IHg9IjkwIiB5PSI0MCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzExMTgyNyI+Sk9ITiBET0U8L3RleHQ+Cjx0ZXh0IHg9IjkwIiB5PSI2MCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmaWxsPSIjZWE1ODBjIj5TZW5pb3IgUHJvZHVjdCBNYW5hZ2VyPC90ZXh0Pgo8cmVjdCB4PSI5MCIgeT0iNzAiIHdpZHRoPSI1MCIgaGVpZ2h0PSIyIiBmaWxsPSIjZjk3MzE2Ii8+Cjx0ZXh0IHg9IjIwIiB5PSIxMjAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiNlYTU4MGMiPkVYUEVSSUVOQ0U8L3RleHQ+CjxjaXJjbGUgY3g9IjMwIiBjeT0iMTYwIiByPSI0IiBmaWxsPSIjZjk3MzE2Ii8+Cjx0ZXh0IHg9IjQwIiB5PSIxNjUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxMTE4MjciPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSIyNDAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiNlYTU4MGMiPkVEVUNBVElPTjwvdGV4dD4KPGNpcmNsZSBjeD0iMzAiIGN5PSIyODAiIHI9IjQiIGZpbGw9IiNmOTczMTYiLz4KPHR4dCB4PSI0MCIgeT0iMjg1IiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMTExODI3Ij5NQkEgaW4gQnVzaW5lc3MgQWRtaW5pc3RyYXRpb248L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSIzNDAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiNlYTU4MGMiPlNLSUxMUzwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjM2MCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjE1IiByeD0iNyIgZmlsbD0iI2ZlZDdhYSIvPgo8cmVjdCB4PSIxMTAiIHk9IjM2MCIgd2lkdGg9IjcwIiBoZWlnaHQ9IjE1IiByeD0iNyIgZmlsbD0iI2ZlZDdhYSIvPgo8L3N2Zz4=',
    styles: {
      primaryColor: '#ea580c',
      secondaryColor: '#78716c',
      fontFamily: 'Inter, sans-serif',
      headerStyle: 'circular-accent',
      sectionStyle: 'dotted-timeline',
      accentColor: '#f97316'
    }
  },
  {
    id: 'tech-cyan',
    name: 'Tech Cyan',
    description: 'Modern tech-focused design with cyan highlights',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNjAiIGZpbGw9IiMwODkxYjIiLz4KPHR4dCB4PSIyMCIgeT0iMzUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIj5KT0hOIERPRTwvdGV4dD4KPHR4dCB4PSIyMDAiIHk9IjM1IiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjkiPmpvaG4uZG9lQGVtYWlsLmNvbTwvdGV4dD4KPHR4dCB4PSIyMCIgeT0iNTAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOSI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjkwIiB3aWR0aD0iNiIgaGVpZ2h0PSI2IiBmaWxsPSIjMDZiNmQ0Ii8+Cjx0ZXh0IHg9IjM1IiB5PSI5OCIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzA4OTFiMiI+RVhQRVJJRU5DRTU8L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSIxMzAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxMTE4MjciPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIyMDAiIHdpZHRoPSI2IiBoZWlnaHQ9IjYiIGZpbGw9IiMwNmI2ZDQiLz4KPHR4dCB4PSIzNSIgeT0iMjA4IiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMDg5MWIyIj5FRFVDQVRJT048L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIzMDAiIHdpZHRoPSI2IiBoZWlnaHQ9IjYiIGZpbGw9IiMwNmI2ZDQiLz4KPHR4dCB4PSIzNSIgeT0iMzA4IiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMDg5MWIyIj5TS0lMTFM8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIzMzAiIHdpZHRoPSI0MCIgaGVpZ2h0PSI4IiByeD0iNCIgZmlsbD0iIzA2YjZkNCIvPgo8cmVjdCB4PSI3MCIgeT0iMzMwIiB3aWR0aD0iNTAiIGhlaWdodD0iOCIgcng9IjQiIGZpbGw9IiMwNmI2ZDQiLz4KPC9zdmc+',
    styles: {
      primaryColor: '#0891b2',
      secondaryColor: '#64748b',
      fontFamily: 'Inter, sans-serif',
      headerStyle: 'split-header',
      sectionStyle: 'square-bullets',
      accentColor: '#06b6d4'
    }
  },
  {
    id: 'bold-purple',
    name: 'Bold Purple',
    description: 'Creative standout design with bold purple accents',
    isPremium: false,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIzNDAiIGhlaWdodD0iMTIwIiBmaWxsPSIjNzMxNGZmIi8+Cjx0ZXh0IHg9IjE3MCIgeT0iNDAiIGZvbnQtZmFtaWx5PSJQb3BwaW5zLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkpPSE4gRE9FPC90ZXh0Pgo8dGV4dCB4PSIxNzAiIHk9IjY1IiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSIxNzAiIHk9IjkwIiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOCIgdGV4dC1hbmNob3I9Im1pZGRsZSI+am9obi5kb2VAZW1haWwuY29tIHwgKDU1NSkgMTIzLTQ1Njc8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIxNDAiIHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiM3MzE0ZmYiLz4KPHR4dCB4PSI0MCIgeT0iMTUwIiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM3MzE0ZmYiPkVYUEVSSUVOQ0U8L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSIxODAiIGZvbnQtZmFtaWx5PSJQb3BwaW5zLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzExMTgyNyI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjI2MCIgd2lkdGg9IjgiIGhlaWdodD0iOCIgZmlsbD0iIzczMTRmZiIvPgo8dGV4dCB4PSI0MCIgeT0iMjcwIiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM3MzE0ZmYiPkVEVUNBVElPTjwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjM0MCIgd2lkdGg9IjgiIGhlaWdodD0iOCIgZmlsbD0iIzczMTRmZiIvPgo8dGV4dCB4PSI0MCIgeT0iMzUwIiBmb250LWZhbWlseT0iUG9wcGlucywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM3MzE0ZmYiPlNLSUxMUzwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjM3MCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjEyIiByeD0iNiIgZmlsbD0iIzk5NTVmZiIvPgo8cmVjdCB4PSI5MCIgeT0iMzcwIiB3aWR0aD0iNzAiIGhlaWdodD0iMTIiIHJ4PSI2IiBmaWxsPSIjOTk1NWZmIi8+Cjwvdmc+',
    styles: {
      primaryColor: '#7314ff',
      secondaryColor: '#64748b',
      fontFamily: 'Poppins, sans-serif',
      headerStyle: 'full-width-banner',
      sectionStyle: 'square-accents',
      accentColor: '#9955ff'
    }
  },

  // PREMIUM TEMPLATES (8)
  {
    id: 'executive-navy',
    name: 'Executive Navy',
    description: 'Premium executive template with sophisticated navy styling',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjMWUzYThhIi8+CjxyZWN0IHg9IjAiIHk9IjEwMCIgd2lkdGg9IjM0MCIgaGVpZ2h0PSI0IiBmaWxsPSIjZGQ5NzA2Ii8+Cjx0ZXh0IHg9IjE3MCIgeT0iNDAiIGZvbnQtZmFtaWx5PSJQbGF5ZmFpciBEaXNwbGF5LCBzZXJpZiIgZm9udC1zaXplPSIyMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5KT0hOIERPRTwvdGV4dD4KPHR4dCB4PSIxNzAiIHk9IjY1IiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjkiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkV4ZWN1dGl2ZSBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIxMzAiIHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNkZDk3MDYiLz4KPHR4dCB4PSI0MCIgeT0iMTQwIiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMWUzYThhIj5FWEVDVVRJVEU8L3RleHQ+Cjx0ZXh0IHg9IjQwIiB5PSIxNTUiIGZvbnQtZmFtaWx5PSJQbGF5ZmFpciBEaXNwbGF5LCBzZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxZTNhOGEiPlNVTU1BUlk8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIyMDAiIHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNkZDk3MDYiLz4KPHR4dCB4PSI0MCIgeT0iMjEwIiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMWUzYThhIj5FWEVDVVRJVUU8L3RleHQ+Cjx0ZXh0IHg9IjQwIiB5PSIyMjUiIGZvbnQtZmFtaWx5PSJQbGF5ZmFpciBEaXNwbGF5LCBzZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxZTNhOGEiPkVYUEVSSUVOQ0U8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIzMDAiIHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNkZDk3MDYiLz4KPHR4dCB4PSI0MCIgeT0iMzEwIiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMWUzYThhIj5FRFVDQVRJT048L3RleHQ+Cjwvdmc+',
    styles: {
      primaryColor: '#1e3a8a',
      secondaryColor: '#475569',
      fontFamily: 'Playfair Display, serif',
      headerStyle: 'executive-banner',
      sectionStyle: 'gold-accents',
      accentColor: '#dd9706'
    }
  },
  {
    id: 'luxury-gold',
    name: 'Luxury Gold',
    description: 'Elegant high-end design with gold accents and premium typography',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSIjZmFmYWZhIiBzdHJva2U9IiNlNWU3ZWIiLz4KPHJlY3QgeD0iMjAiIHk9IjIwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjEiIGZpbGw9IiNkOTc3MDYiLz4KPHR4dCB4PSIxNzAiIHk9IjUwIiBmb250LWZhbWlseT0iQ3JpbXNvbiBUZXh0LCBzZXJpZiIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM5MjQwMGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiPkpPSE4gRE9FPC90ZXh0Pgo8dGV4dCB4PSIxNzAiIHk9IjcwIiBmb250LWZhbWlseT0iQ3JpbXNvbiBUZXh0LCBzZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzkyNDAwZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjkwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjEiIGZpbGw9IiNkOTc3MDYiLz4KPHJlY3QgeD0iMjAiIHk9IjEyMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZDk3NzA2Ii8+Cjx0ZXh0IHg9IjQwIiB5PSIxMzIiIGZvbnQtZmFtaWx5PSJDcmltc29uIFRleHQsIHNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzkyNDAwZSI+UFJPRUVTU0lPTkFMIEVYUEVSSUVOQ0U8L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSIxNjAiIGZvbnQtZmFtaWx5PSJDcmltc29uIFRleHQsIHNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzExMTgyNyI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjI0MCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZDk3NzA2Ii8+Cjx0ZXh0IHg9IjQwIiB5PSIyNTIiIGZvbnQtZmFtaWx5PSJDcmltc29uIFRleHQsIHNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzkyNDAwZSI+RURVU0FUSU9OPC90ZXh0Pgo8cmVjdCB4PSIyMCIgeT0iMzIwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNkOTc3MDYiLz4KPHR4dCB4PSI0MCIgeT0iMzMyIiBmb250LWZhbWlseT0iQ3JpbXNvbiBUZXh0LCBzZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM5MjQwMGUiPkNPUkUgQ09NUEVURU5DSUVTPC90ZXh0Pgo8cmVjdCB4PSIyMCIgeT0iNDEwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjEiIGZpbGw9IiNkOTc3MDYiLz4KPC9zdmc+',
    styles: {
      primaryColor: '#92400e',
      secondaryColor: '#78716c',
      fontFamily: 'Crimson Text, serif',
      headerStyle: 'luxury-centered',
      sectionStyle: 'gold-squares',
      accentColor: '#d97706'
    }
  },
  {
    id: 'creative-gradient',
    name: 'Creative Gradient',
    description: 'Artistic design with modern gradients and creative layout',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9ImdyYWQxIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj4KPHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzgzMTRmZjtzdG9wLW9wYWNpdHk6MSIgLz4KPHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojZWM0ODk5O3N0b3Atb3BhY2l0eToxIiAvPgo8L2xpbmVhckdyYWRpZW50Pgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iMTIwIiBmaWxsPSJ1cmwoI2dyYWQxKSIvPgo8dGV4dCB4PSIxNzAiIHk9IjUwIiBmb250LWZhbWlseT0iTW9udHNlcnJhdCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIyMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5KT0hOIERPRTwvdGV4dD4KPHR4dCB4PSIxNzAiIHk9IjcwIiBmb250LWZhbWlseT0iTW9udHNlcnJhdCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+Q3JlYXRpdmUgUHJvZHVjdCBNYW5hZ2VyPC90ZXh0Pgo8Y2lyY2xlIGN4PSIzMCIgY3k9IjE2MCIgcj0iNiIgZmlsbD0iIzgzMTRmZiIvPgo8dGV4dCB4PSI0NSIgeT0iMTY1IiBmb250LWZhbWlseT0iTW9udHNlcnJhdCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM4MzE0ZmYiPkVYUEVSSUVOQ0U8L3RleHQ+Cjx0ZXh0IHg9IjMwIiB5PSIxOTAiIGZvbnQtZmFtaWx5PSJNb250c2VycmF0LCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzExMTgyNyI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPGNpcmNsZSBjeD0iMzAiIGN5PSIyNjAiIHI9IjYiIGZpbGw9IiNlYzQ4OTkiLz4KPHR4dCB4PSI0NSIgeT0iMjY1IiBmb250LWZhbWlseT0iTW9udHNlcnJhdCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiNlYzQ4OTkiPkVEVUNBVElPTjwvdGV4dD4KPGNpcmNsZSBjeD0iMzAiIGN5PSIzNDAiIHI9IjYiIGZpbGw9IiM4MzE0ZmYiLz4KPHR4dCB4PSI0NSIgeT0iMzQ1IiBmb250LWZhbWlseT0iTW9udHNlcnJhdCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM4MzE0ZmYiPlNLSUxMUzwvdGV4dD4KPC9zdmc+',
    styles: {
      primaryColor: '#8314ff',
      secondaryColor: '#64748b',
      fontFamily: 'Montserrat, sans-serif',
      headerStyle: 'gradient-banner',
      sectionStyle: 'circular-gradient',
      accentColor: '#ec4899'
    }
  },
  {
    id: 'sophisticated-burgundy',
    name: 'Sophisticated Burgundy',
    description: 'Refined professional design with burgundy elegance',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIxMjAiIGhlaWdodD0iNDQwIiBmaWxsPSIjOTMxNjI2Ii8+Cjx0ZXh0IHg9IjYwIiB5PSI2MCIgZm9udC1mYW1pbHk9IkVCIEdhcmFtb25kLCBzZXJpZiIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5KT0hOPC90ZXh0Pgo8dGV4dCB4PSI2MCIgeT0iODAiIGZvbnQtZmFtaWx5PSJFQiBHYXJhbW9uZCwgc2VyaWYiIGZvbnQtc2l6ZT0iMTYiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+RE9FPC90ZXh0Pgo8dGV4dCB4PSI2MCIgeT0iMTEwIiBmb250LWZhbWlseT0iRUIgR2FyYW1vbmQsIHNlcmlmIiBmb250LXNpemU9IjEwIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC45IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TZW5pb3IgUHJvZHVjdDwvdGV4dD4KPHR4dCB4PSI2MCIgeT0iMTI1IiBmb250LWZhbWlseT0iRUIgR2FyYW1vbmQsIHNlcmlmIiBmb250LXNpemU9IjEwIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC45IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5NYW5hZ2VyPC90ZXh0Pgo8dGV4dCB4PSIxNDAiIHk9IjUwIiBmb250LWZhbWlseT0iRUIgR2FyYW1vbmQsIHNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzkzMTYyNiI+UFJPRUVTU0lPTkFMPC90ZXh0Pgo8dGV4dCB4PSIxNDAiIHk9IjY4IiBmb250LWZhbWlseT0iRUIgR2FyYW1vbmQsIHNlcmlmIiBmb250LXNpemU9IjE2IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzkzMTYyNiI+RVhQRVJJRU5DRTU8L3RleHQ+CjxyZWN0IHg9IjEzNSIgeT0iODAiIHdpZHRoPSI0IiBoZWlnaHQ9IjgwIiBmaWxsPSIjZGM5NDI2Ii8+Cjx0ZXh0IHg9IjE0NSIgeT0iMTAwIiBmb250LWZhbWlseT0iRUIgR2FyYW1vbmQsIHNlcmlmIiBmb250LXNpemU9IjEwIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzExMTgyNyI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSIxNDAiIHk9IjIwMCIgZm9udC1mYW1pbHk9IkVCIEdhcmFtb25kLCBzZXJpZiIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM5MzE2MjYiPkVEVUNBVElPTjwvdGV4dD4KPHR4dCB4PSIxNDAiIHk9IjMwMCIgZm9udC1mYW1pbHk9IkVCIEdhcmFtb25kLCBzZXJpZiIgZm9udC1zaXplPSIxNiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM5MzE2MjYiPkNPUkUgU0tJTExTPC90ZXh0Pgo8L3N2Zz4=',
    styles: {
      primaryColor: '#931626',
      secondaryColor: '#78716c',
      fontFamily: 'EB Garamond, serif',
      headerStyle: 'sidebar-burgundy',
      sectionStyle: 'vertical-accent',
      accentColor: '#dc9426'
    }
  },
  {
    id: 'modern-teal',
    name: 'Modern Teal',
    description: 'Contemporary clean design with teal highlights',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxyZWN0IHg9IjAiIHk9IjAiIHdpZHRoPSIzNDAiIGhlaWdodD0iODAiIGZpbGw9IiMwZjc2NmUiLz4KPHJlY3QgeD0iMCIgeT0iODAiIHdpZHRoPSIzNDAiIGhlaWdodD0iNCIgZmlsbD0iIzE0Yjg4OSIvPgo8dGV4dCB4PSI1MCIgeT0iMzUiIGZvbnQtZmFtaWx5PSJSb2JvdG8sIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTgiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSJ3aGl0ZSI+Sk9ITiBET0U8L3RleHQ+Cjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1mYW1pbHk9IlJvYm90bywgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOSI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSIyNDAiIHk9IjM1IiBmb250LWZhbWlseT0iUm9ib3RvLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEwIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC45Ij5qb2huLmRvZUBlbWFpbC5jb208L3RleHQ+Cjx0ZXh0IHg9IjI0MCIgeT0iNTUiIGZvbnQtZmFtaWx5PSJSb2JvdG8sIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTAiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjkiPig1NTUpIDEyMy00NTY3PC90ZXh0Pgo8cG9seWdvbiBwb2ludHM9IjIwLDEyMCAzMCwxMTAgMzAsMTMwIiBmaWxsPSIjMTRiODg5Ii8+Cjx0ZXh0IHg9IjQwIiB5PSIxMjUiIGZvbnQtZmFtaWx5PSJSb2JvdG8sIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMGY3NjZlIj5FWFBFUKLFOQ0U8L3RleHQ+Cjx0ZXh0IHg9IjIwIiB5PSIxNjAiIGZvbnQtZmFtaWx5PSJSb2JvdG8sIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMTExODI3Ij5TZW5pb3IgUHJvZHVjdCBNYW5hZ2VyPC90ZXh0Pgo8cG9seWdvbiBwb2ludHM9IjIwLDIyMCAzMCwyMTAgMzAsMjMwIiBmaWxsPSIjMTRiODg5Ii8+Cjx0ZXh0IHg9IjQwIiB5PSIyMjUiIGZvbnQtZmFtaWx5PSJSb2JvdG8sIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMGY3NjZlIj5FRFVDQVRJT048L3RleHQ+Cjxwb2x5Z29uIHBvaW50cz0iMjAsMzIwIDMwLDMxMCAzMCwzMzAiIGZpbGw9IiMxNGI4ODkiLz4KPHR4dCB4PSI0MCIgeT0iMzI1IiBmb250LWZhbWlseT0iUm9ib3RvLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzBmNzY2ZSI+U0tJTExTPC90ZXh0Pgo8L3N2Zz4=',
    styles: {
      primaryColor: '#0f766e',
      secondaryColor: '#64748b',
      fontFamily: 'Roboto, sans-serif',
      headerStyle: 'modern-split',
      sectionStyle: 'arrow-bullets',
      accentColor: '#14b889'
    }
  },
  {
    id: 'elegant-rose',
    name: 'Elegant Rose',
    description: 'Sophisticated feminine design with rose gold accents',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSIjZmRmMmY4IiBzdHJva2U9IiNlNWU3ZWIiLz4KPGVsbGlwc2UgY3g9IjE3MCIgY3k9IjYwIiByeD0iMTUwIiByeT0iNDAiIGZpbGw9IiNmOWE4ZDQiLz4KPHR4dCB4PSIxNzAiIHk9IjQ1IiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjODgxMzM3IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Kb2huIERvZTwvdGV4dD4KPHR4dCB4PSIxNzAiIHk9IjY1IiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTIiIGZpbGw9IiM4ODEzMzciIHRleHQtYW5jaG9yPSJtaWRkbGUiPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIxMDAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMiIgZmlsbD0iI2Y5YThkNCIvPgo8Y2lyY2xlIGN4PSIzMCIgY3k9IjE0MCIgcj0iOCIgZmlsbD0iI2Y5YThkNCIvPgo8dGV4dCB4PSI0NSIgeT0iMTQ3IiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjODgxMzM3Ij5FWFBFUKLFOQ0U8L3RleHQ+Cjx0ZXh0IHg9IjMwIiB5PSIxNzUiIGZvbnQtZmFtaWx5PSJQbGF5ZmFpciBEaXNwbGF5LCBzZXJpZiIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMxMTE4MjciPlNlbmlvciBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxjaXJjbGUgY3g9IjMwIiBjeT0iMjQwIiByPSI4IiBmaWxsPSIjZjlhOGQ0Ii8+Cjx0ZXh0IHg9IjQ1IiB5PSIyNDciIGZvbnQtZmFtaWx5PSJQbGF5ZmFpciBEaXNwbGF5LCBzZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM4ODEzMzciPkVEVUNBVElPTjwvdGV4dD4KPGNpcmNsZSBjeD0iMzAiIGN5PSIzMjAiIHI9IjgiIGZpbGw9IiNmOWE4ZDQiLz4KPHR4dCB4PSI0NSIgeT0iMzI3IiBmb250LWZhbWlseT0iUGxheWZhaXIgRGlzcGxheSwgc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjODgxMzM3Ij5TS0lMTFM8L3RleHQ+CjxyZWN0IHg9IjMwIiB5PSIzNTAiIHdpZHRoPSI4MCIgaGVpZ2h0PSIxMCIgcng9IjUiIGZpbGw9IiNmOWE4ZDQiLz4KPHJlY3QgeD0iMTIwIiB5PSIzNTAiIHdpZHRoPSI2MCIgaGVpZ2h0PSIxMCIgcng9IjUiIGZpbGw9IiNmOWE4ZDQiLz4KPC9zdmc+',
    styles: {
      primaryColor: '#881337',
      secondaryColor: '#78716c',
      fontFamily: 'Playfair Display, serif',
      headerStyle: 'elegant-oval',
      sectionStyle: 'rose-circles',
      accentColor: '#f9a8d4'
    }
  },
  {
    id: 'corporate-charcoal',
    name: 'Corporate Charcoal',
    description: 'High-end corporate design with charcoal sophistication',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSIjZjlmYWZiIiBzdHJva2U9IiNlNWU3ZWIiLz4KPHJlY3QgeD0iMjAiIHk9IjIwIiB3aWR0aD0iMzAwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjMzc0MTUxIi8+Cjx0ZXh0IHg9IjQwIiB5PSI0NSIgZm9udC1mYW1pbHk9IkludGVyLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0id2hpdGUiPkpPSE4gRE9FPC90ZXh0Pgo8dGV4dCB4PSI0MCIgeT0iNjUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuOSI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHR4dCB4PSI0MCIgeT0iODAiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSI5IiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC44Ij5qb2huLmRvZUBlbWFpbC5jb20gfCAoNTU1KSAxMjMtNDU2NzwvdGV4dD4KPHJlY3QgeD0iMjQwIiB5PSI0MCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjNmI3MjgwIi8+Cjx0ZXh0IHg9IjI3MCIgeT0iNjIiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5QSE9UTzwvdGV4dD4KPHJlY3QgeD0iMjAiIHk9IjEzMCIgd2lkdGg9IjgiIGhlaWdodD0iOCIgZmlsbD0iIzM3NDE1MSIvPgo8dGV4dCB4PSI0MCIgeT0iMTQwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMzc0MTUxIj5FWEVDVVRJVUU8L3RleHQ+Cjx0ZXh0IHg9IjQwIiB5PSIxNTUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMzNzQxNTEiPlNVTU1BUlk8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIyMDAiIHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMzNzQxNTEiLz4KPHR4dCB4PSI0MCIgeT0iMjEwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMzc0MTUxIj5FWEVDVVRJVUU8L3RleHQ+Cjx0ZXh0IHg9IjQwIiB5PSIyMjUiIGZvbnQtZmFtaWx5PSJJbnRlciwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMzNzQxNTEiPkVYUEVSSUVOQ0U8L3RleHQ+CjxyZWN0IHg9IjIwIiB5PSIzMDAiIHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiMzNzQxNTEiLz4KPHR4dCB4PSI0MCIgeT0iMzEwIiBmb250LWZhbWlseT0iSW50ZXIsIHNhbnMtc2VyaWYiIGZvbnQtc2l6ZT0iMTQiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjMzc0MTUxIj5FRFVDQVRJT048L3RleHQ+Cjwvc3ZnPg==',
    styles: {
      primaryColor: '#374151',
      secondaryColor: '#6b7280',
      fontFamily: 'Inter, sans-serif',
      headerStyle: 'corporate-box',
      sectionStyle: 'square-minimal',
      accentColor: '#9ca3af'
    }
  },
  {
    id: 'artistic-indigo',
    name: 'Artistic Indigo',
    description: 'Creative unique layout with artistic indigo elements',
    isPremium: true,
    thumbnailImage: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzQwIiBoZWlnaHQ9IjQ0MCIgdmlld0JveD0iMCAwIDM0MCA0NDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIzNDAiIGhlaWdodD0iNDQwIiBmaWxsPSJ3aGl0ZSIgc3Ryb2tlPSIjZTVlN2ViIi8+CjxwYXRoIGQ9Ik0wIDAgTDM0MCA4MCBMIDM0MCAyMCBMIDAgMTAwIFoiIGZpbGw9IiM0MzM4Y2EiLz4KPHR4dCB4PSI1MCIgeT0iNDAiIGZvbnQtZmFtaWx5PSJNb250c2VycmF0LCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0id2hpdGUiPkpPSE4gRE9FPC90ZXh0Pgo8dGV4dCB4PSI1MCIgeT0iNjAiIGZvbnQtZmFtaWx5PSJNb250c2VycmF0LCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC45Ij5DcmVhdGl2ZSBQcm9kdWN0IE1hbmFnZXI8L3RleHQ+CjxwYXRoIGQ9Ik0yMCAxNDAgTDQwIDEyMCBMIDYwIDE0MCBMIDQWIDE2MCBaIiBmaWxsPSIjNjM2NmYxIi8+Cjx0ZXh0IHg9IjgwIiB5PSIxNDUiIGZvbnQtZmFtaWx5PSJNb250c2VycmF0LCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzQzMzhjYSI+RVhQRVJJRU5DRTU8L3RleHQ+Cjx0ZXh0IHg9IjMwIiB5PSIxODAiIGZvbnQtZmFtaWx5PSJNb250c2VycmF0LCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEyIiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzExMTgyNyI+U2VuaW9yIFByb2R1Y3QgTWFuYWdlcjwvdGV4dD4KPHBhdGggZD0iTTIwIDI0MCBMNDAGMJIWMCBMIDY2IDI0MCBMIDQWIDI2MCBaIiBmaWxsPSIjNjM2NmYxIi8+Cjx0ZXh0IHg9IjgwIiB5PSIyNDUiIGZvbnQtZmFtaWx5PSJNb250c2VycmF0LCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzQzMzhjYSI+RURVU0FUSU9OPC90ZXh0Pgo8cGF0aCBkPSJNMjAgMzQwIEw0MCAzMjAgTCA2MCAzNDAgTCA0MCAzNjAgWiIgZmlsbD0iIzYzNjZmMSIvPgo8dGV4dCB4PSI4MCIgeT0iMzQ1IiBmb250LWZhbWlseT0iTW9udHNlcnJhdCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiM0MzM4Y2EiPlNLSUxMUzwvdGV4dD4KPHJlY3QgeD0iMzAiIHk9IjM3MCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjgiIHJ4PSI0IiBmaWxsPSIjNjM2NmYxIi8+CjxyZWN0IHg9IjkwIiB5PSIzNzAiIHdpZHRoPSI2MCIgaGVpZ2h0PSI4IiByeD0iNCIgZmlsbD0iIzYzNjZmMSIvPgo8L3N2Zz4=',
    styles: {
      primaryColor: '#4338ca',
      secondaryColor: '#64748b',
      fontFamily: 'Montserrat, sans-serif',
      headerStyle: 'artistic-diagonal',
      sectionStyle: 'diamond-bullets',
      accentColor: '#6366f1'
    }
  }
];

// Rest of the existing functions remain the same...
export const SAMPLE_WORK_EXPERIENCES: WorkExperience[] = [
  {
    id: '1',
    company: 'TechCorp Inc.',
    position: 'Senior Product Manager',
    startDate: '2021-03',
    endDate: '2024-01',
    description: 'Led product strategy and development for fintech payment solutions serving 2M+ users.',
    achievements: [
      'Increased user engagement by 45% through data-driven product improvements',
      'Launched 3 major features that generated $2M in additional revenue',
      'Managed cross-functional team of 12 engineers, designers, and analysts'
    ],
    tags: [FUNCTIONAL_ROLES[0], INDUSTRY_DOMAINS[0]] // Product Manager, Fintech
  },
  {
    id: '2',
    company: 'EduTech Solutions',
    position: 'Program Manager',
    startDate: '2019-06',
    endDate: '2021-02',
    description: 'Managed educational technology programs and partnerships with K-12 institutions.',
    achievements: [
      'Scaled program from 50 to 500+ partner schools',
      'Reduced implementation time by 60% through process optimization',
      'Led partnerships team of 8 members across 3 regions'
    ],
    tags: [FUNCTIONAL_ROLES[1], INDUSTRY_DOMAINS[1]] // Program Manager, Education
  },
  {
    id: '3',
    company: 'HealthTech Innovations',
    position: 'Strategic Partnerships Manager',
    startDate: '2017-08',
    endDate: '2019-05',
    description: 'Developed and managed strategic partnerships with healthcare providers and technology vendors.',
    achievements: [
      'Negotiated partnerships worth $5M+ in combined value',
      'Established relationships with 25+ healthcare systems',
      'Created partnership framework adopted company-wide'
    ],
    tags: [FUNCTIONAL_ROLES[2], INDUSTRY_DOMAINS[2]] // Partnerships Manager, Healthcare
  }
];

export const createSampleMasterResume = (userId: string): MasterResume => ({
  id: Date.now().toString(),
  userId,
  personalInfo: {
    firstName: 'Sarah',
    lastName: 'Chen',
    email: 'sarah.chen@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
    linkedIn: 'linkedin.com/in/sarahchen',
    website: 'sarahchen.com'
  },
  workExperiences: SAMPLE_WORK_EXPERIENCES,
  education: [
    {
      id: '1',
      institution: 'Stanford University',
      degree: 'MBA',
      field: 'Business Administration',
      graduationDate: '2017-06',
      gpa: '3.8'
    },
    {
      id: '2',
      institution: 'UC Berkeley',
      degree: 'BS',
      field: 'Computer Science',
      graduationDate: '2015-05',
      gpa: '3.7'
    }
  ],
  skills: [
    'Product Strategy', 'Program Management', 'Data Analysis', 'Cross-functional Leadership',
    'Agile/Scrum', 'SQL', 'Python', 'Stakeholder Management', 'Partnership Development',
    'Financial Modeling', 'User Research', 'A/B Testing'
  ],
  certifications: [
    'Certified Scrum Product Owner (CSPO)',
    'Google Analytics Certified',
    'AWS Cloud Practitioner'
  ],
  createdDate: new Date().toISOString(),
  lastModifiedDate: new Date().toISOString(),
  parsingStatus: 'completed'
});

export const analyzeJobDescription = (jobDescription: string): { functionalRole: string; industryDomain: string; requiredSkills: string[] } => {
  // Mock job description analysis
  const text = jobDescription.toLowerCase();
  
  let functionalRole = 'Product Manager';
  if (text.includes('program manager') || text.includes('program management')) {
    functionalRole = 'Program Manager';
  } else if (text.includes('partnership') || text.includes('business development')) {
    functionalRole = 'Partnerships Manager';
  } else if (text.includes('operations') || text.includes('ops')) {
    functionalRole = 'Operations Manager';
  } else if (text.includes('strategy') || text.includes('strategic')) {
    functionalRole = 'Strategy Manager';
  }
  
  let industryDomain = 'SaaS';
  if (text.includes('fintech') || text.includes('payment') || text.includes('financial')) {
    industryDomain = 'Fintech';
  } else if (text.includes('education') || text.includes('learning') || text.includes('school')) {
    industryDomain = 'Education';
  } else if (text.includes('healthcare') || text.includes('medical') || text.includes('health')) {
    industryDomain = 'Healthcare';
  } else if (text.includes('ecommerce') || text.includes('retail') || text.includes('marketplace')) {
    industryDomain = 'E-commerce';
  }
  
  const requiredSkills = [
    'Product Strategy', 'Data Analysis', 'Cross-functional Leadership', 'Agile/Scrum'
  ];
  
  return { functionalRole, industryDomain, requiredSkills };
};

export const generateCoverLetter = (resumeVersion: ResumeVersion, jobDescription: string, masterResume: MasterResume, length: 'short' | 'medium' | 'long' = 'medium'): string => {
  // Extract the actual user's name from the master resume
  const fullName = `${masterResume.personalInfo.firstName} ${masterResume.personalInfo.lastName}`;
  
  const templates = {
    short: `Dear Hiring Manager,

I am excited to apply for the ${resumeVersion.targetRole} position${resumeVersion.targetCompany ? ` at ${resumeVersion.targetCompany}` : ''}. With my background in ${resumeVersion.tagline.toLowerCase()}, I am confident I can contribute to your team's success.

${resumeVersion.summary}

I would welcome the opportunity to discuss how my experience aligns with your needs. Thank you for your consideration.

Best regards,
${fullName}`,
    
    medium: `Dear Hiring Manager,

I am writing to express my strong interest in the ${resumeVersion.targetRole} position${resumeVersion.targetCompany ? ` at ${resumeVersion.targetCompany}` : ''}. Your job posting immediately caught my attention as it aligns perfectly with my professional background and career aspirations.

${resumeVersion.summary}

What particularly excites me about this opportunity is the chance to leverage my experience in a dynamic environment. I am drawn to your company's mission and believe my skills in cross-functional leadership and strategic thinking would be valuable additions to your team.

I have attached my resume for your review and would welcome the opportunity to discuss how my background and enthusiasm can contribute to your organization's continued success. Thank you for considering my application.

Sincerely,
${fullName}`,
    
    long: `Dear Hiring Manager,

I am writing to express my enthusiastic interest in the ${resumeVersion.targetRole} position${resumeVersion.targetCompany ? ` at ${resumeVersion.targetCompany}` : ''}. After reviewing the job description, I am confident that my background and experience make me an ideal candidate for this role.

${resumeVersion.summary}

Throughout my career, I have consistently demonstrated the ability to drive results in fast-paced, collaborative environments. My experience has taught me the importance of data-driven decision making, stakeholder alignment, and maintaining a customer-centric approach to problem-solving.

What particularly attracts me to this opportunity is your company's commitment to innovation and growth. I am excited about the prospect of contributing to your team's success while continuing to develop my skills in an environment that values both individual contribution and collaborative achievement.

I have attached my resume for your detailed review and would be delighted to discuss how my experience and passion align with your team's needs. I am available for an interview at your convenience and look forward to the opportunity to contribute to your organization's continued success.

Thank you for your time and consideration.

Best regards,
${fullName}`
  };
  
  return templates[length];
};