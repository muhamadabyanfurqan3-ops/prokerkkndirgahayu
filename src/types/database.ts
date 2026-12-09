export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];
export type ContentStatus = "draft" | "published" | "archived";
export type AdminRole = "super_admin" | "admin_desa" | "editor";

type Table<Row, RequiredInsert extends keyof Row = never> = {
  Row: Row;
  Insert: Partial<Row> & Pick<Row, RequiredInsert>;
  Update: Partial<Row>;
  Relationships: [];
};

type Timestamps = { created_at: string; updated_at: string };
type ContentFields = Timestamps & {
  id: string;
  created_by: string | null;
  updated_by: string | null;
  status: ContentStatus;
  published_at: string | null;
};

export type Database = {
  public: {
    Tables: {
      admin_profiles: Table<Timestamps & {
        user_id: string;
        full_name: string | null;
        role: AdminRole;
        assigned_modules: string[];
        is_active: boolean;
      }, "user_id" | "role">;
      village_profile: Table<ContentFields & {
        profile_key: "main";
        village_name: string;
        history: string | null;
        name_origin: string | null;
        vision: string | null;
        mission: string[];
        area_hectares: number | null;
        boundaries: Json;
        population_total: number | null;
        households_total: number | null;
        office_address: string | null;
        office_phone: string | null;
        official_whatsapp: string | null;
        office_hours: string | null;
        map_url: string | null;
        latitude: number | null;
        longitude: number | null;
        hero_image_path: string | null;
      }>;
      dusuns: Table<ContentFields & {
        slug: string;
        name: string;
        description: string | null;
        head_name: string | null;
        geography: string | null;
        latitude: number | null;
        longitude: number | null;
        image_path: string | null;
      }, "slug" | "name">;
      officials: Table<ContentFields & {
        slug: string;
        full_name: string;
        position_title: string;
        responsibilities: string | null;
        term_start: string | null;
        term_end: string | null;
        dusun_id: string | null;
        photo_path: string | null;
      }, "slug" | "full_name" | "position_title">;
      farmer_groups: Table<ContentFields & {
        slug: string;
        name: string;
        dusun_id: string | null;
        leader_name: string | null;
        description: string | null;
        photo_path: string | null;
      }, "slug" | "name">;
      farmer_group_contacts: Table<Timestamps & {
        id: string;
        farmer_group_id: string;
        contact_type: "phone" | "whatsapp";
        contact_value: string;
        publication_approved: boolean;
        approved_by: string | null;
        approved_at: string | null;
      }, "farmer_group_id" | "contact_type" | "contact_value">;
      commodities: Table<ContentFields & {
        slug: string;
        name: string;
        category: string | null;
        description: string | null;
        production_information: string | null;
        photo_path: string | null;
      }, "slug" | "name">;
      farmer_group_commodities: Table<{ farmer_group_id: string; commodity_id: string; created_at: string }, "farmer_group_id" | "commodity_id">;
      umkm: Table<ContentFields & {
        slug: string;
        business_name: string;
        category: string | null;
        description: string | null;
        address: string | null;
        dusun_id: string | null;
        map_url: string | null;
        latitude: number | null;
        longitude: number | null;
        photo_path: string | null;
      }, "slug" | "business_name">;
      umkm_public_owners: Table<Timestamps & {
        umkm_id: string;
        owner_name: string;
        publication_approved: boolean;
        approved_by: string | null;
        approved_at: string | null;
      }, "umkm_id" | "owner_name">;
      umkm_contacts: Table<Timestamps & {
        id: string;
        umkm_id: string;
        contact_type: "phone" | "whatsapp";
        contact_value: string;
        publication_approved: boolean;
        approved_by: string | null;
        approved_at: string | null;
      }, "umkm_id" | "contact_type" | "contact_value">;
      news_categories: Table<Timestamps & { id: string; slug: string; name: string; is_active: boolean }, "slug" | "name">;
      news: Table<ContentFields & {
        slug: string;
        title: string;
        excerpt: string | null;
        content: string;
        category_id: string;
        author_id: string | null;
        author_name: string | null;
        featured_image_path: string | null;
      }, "slug" | "title" | "category_id">;
      galleries: Table<ContentFields & {
        slug: string;
        title: string;
        description: string | null;
        alt_text: string;
        category: string | null;
        image_path: string;
      }, "slug" | "title" | "alt_text" | "image_path">;
      site_settings: Table<Timestamps & { key: string; value: Json; updated_by: string | null }, "key">;
    };
    Views: Record<string, never>;
    Functions: {
      can_manage_content: { Args: { area: string }; Returns: boolean };
      has_any_role: { Args: { allowed_roles: string[] }; Returns: boolean };
      is_public_media: { Args: { object_path: string }; Returns: boolean };
    };
    Enums: { content_status: ContentStatus };
    CompositeTypes: Record<string, never>;
  };
};
