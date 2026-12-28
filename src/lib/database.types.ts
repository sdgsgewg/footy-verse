export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      activity_logs: {
        Row: {
          action: string
          actor_id: string
          created_at: string
          description: string | null
          entity_id: string | null
          entity_type: string
          id: string
          metadata: Json | null
          title: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id: string
          created_at?: string
          description?: string | null
          entity_id?: string | null
          entity_type: string
          id?: string
          metadata?: Json | null
          title: string
        }
        Update: {
          action?: string
          actor_id?: string
          created_at?: string
          description?: string | null
          entity_id?: string | null
          entity_type?: string
          id?: string
          metadata?: Json | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_logs_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      club_teams: {
        Row: {
          age_group: string | null
          club_id: string
          created_at: string
          gender: Database["public"]["Enums"]["Gender"]
          id: string
          squad_type: Database["public"]["Enums"]["SquadType"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          age_group?: string | null
          club_id: string
          created_at?: string
          gender: Database["public"]["Enums"]["Gender"]
          id?: string
          squad_type: Database["public"]["Enums"]["SquadType"]
          updated_at?: string | null
        }
        Update: {
          age_group?: string | null
          club_id?: string
          created_at?: string
          gender?: Database["public"]["Enums"]["Gender"]
          id?: string
          squad_type?: Database["public"]["Enums"]["SquadType"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "club_teams_club_id_fkey"
            columns: ["club_id"]
            isOneToOne: false
            referencedRelation: "clubs"
            referencedColumns: ["id"]
          },
        ]
      }
      clubs: {
        Row: {
          created_at: string
          full_name: string
          id: string
          image: string | null
          nation_id: string
          short_name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          id?: string
          image?: string | null
          nation_id: string
          short_name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          image?: string | null
          nation_id?: string
          short_name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clubs_nation_id_fkey"
            columns: ["nation_id"]
            isOneToOne: false
            referencedRelation: "nationalities"
            referencedColumns: ["id"]
          },
        ]
      }
      competition_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      competition_participants: {
        Row: {
          club_team_id: string | null
          competition_season_id: string
          created_at: string
          group_name: string | null
          id: string
          national_team_id: string | null
          seed: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          club_team_id?: string | null
          competition_season_id: string
          created_at?: string
          group_name?: string | null
          id?: string
          national_team_id?: string | null
          seed?: string | null
          updated_at?: string | null
        }
        Update: {
          club_team_id?: string | null
          competition_season_id?: string
          created_at?: string
          group_name?: string | null
          id?: string
          national_team_id?: string | null
          seed?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "competition_participants_club_team_id_fkey"
            columns: ["club_team_id"]
            isOneToOne: false
            referencedRelation: "club_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competition_participants_competition_season_id_fkey"
            columns: ["competition_season_id"]
            isOneToOne: false
            referencedRelation: "competition_seasons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competition_participants_national_team_id_fkey"
            columns: ["national_team_id"]
            isOneToOne: false
            referencedRelation: "national_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      competition_scopes: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      competition_seasons: {
        Row: {
          competition_id: string
          created_at: string
          end_date: string
          id: string
          name: string | null
          season_label: string
          slug: string
          start_date: string
          updated_at: string | null
          winner_club_team_id: string | null
          winner_national_team_id: string | null
        }
        ComputedFields: never
        Insert: {
          competition_id: string
          created_at?: string
          end_date: string
          id?: string
          name?: string | null
          season_label: string
          slug: string
          start_date: string
          updated_at?: string | null
          winner_club_team_id?: string | null
          winner_national_team_id?: string | null
        }
        Update: {
          competition_id?: string
          created_at?: string
          end_date?: string
          id?: string
          name?: string | null
          season_label?: string
          slug?: string
          start_date?: string
          updated_at?: string | null
          winner_club_team_id?: string | null
          winner_national_team_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "competition_seasons_competition_id_fkey"
            columns: ["competition_id"]
            isOneToOne: false
            referencedRelation: "competitions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competition_seasons_winner_club_team_id_fkey"
            columns: ["winner_club_team_id"]
            isOneToOne: false
            referencedRelation: "club_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competition_seasons_winner_national_team_id_fkey"
            columns: ["winner_national_team_id"]
            isOneToOne: false
            referencedRelation: "national_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      competition_squad_players: {
        Row: {
          competition_participant_id: string
          created_at: string
          id: string
          is_captain: boolean
          is_vice_captain: boolean
          player_career_id: string
          registered_at: string
          shirt_number: number | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          competition_participant_id: string
          created_at?: string
          id?: string
          is_captain?: boolean
          is_vice_captain?: boolean
          player_career_id: string
          registered_at: string
          shirt_number?: number | null
          status: string
          updated_at?: string | null
        }
        Update: {
          competition_participant_id?: string
          created_at?: string
          id?: string
          is_captain?: boolean
          is_vice_captain?: boolean
          player_career_id?: string
          registered_at?: string
          shirt_number?: number | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "competition_squad_players_competition_participant_id_fkey"
            columns: ["competition_participant_id"]
            isOneToOne: false
            referencedRelation: "competition_participants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competition_squad_players_player_career_id_fkey"
            columns: ["player_career_id"]
            isOneToOne: false
            referencedRelation: "player_careers"
            referencedColumns: ["id"]
          },
        ]
      }
      competitions: {
        Row: {
          age_group: string
          competition_category_id: string
          competition_scope_id: string
          confederation_id: string | null
          created_at: string
          description: string | null
          founded_year: number
          gender: string
          id: string
          image: string | null
          name: string
          nationality_id: string | null
          participant_type: string
          region_id: string | null
          short_name: string | null
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          age_group: string
          competition_category_id: string
          competition_scope_id: string
          confederation_id?: string | null
          created_at?: string
          description?: string | null
          founded_year: number
          gender: string
          id?: string
          image?: string | null
          name: string
          nationality_id?: string | null
          participant_type: string
          region_id?: string | null
          short_name?: string | null
          slug: string
          updated_at?: string | null
        }
        Update: {
          age_group?: string
          competition_category_id?: string
          competition_scope_id?: string
          confederation_id?: string | null
          created_at?: string
          description?: string | null
          founded_year?: number
          gender?: string
          id?: string
          image?: string | null
          name?: string
          nationality_id?: string | null
          participant_type?: string
          region_id?: string | null
          short_name?: string | null
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "competitions_competition_category_id_fkey"
            columns: ["competition_category_id"]
            isOneToOne: false
            referencedRelation: "competition_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competitions_competition_scope_id_fkey"
            columns: ["competition_scope_id"]
            isOneToOne: false
            referencedRelation: "competition_scopes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competitions_confederation_id_fkey"
            columns: ["confederation_id"]
            isOneToOne: false
            referencedRelation: "confederations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competitions_nationality_id_fkey"
            columns: ["nationality_id"]
            isOneToOne: false
            referencedRelation: "nationalities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "competitions_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      confederations: {
        Row: {
          created_at: string
          founded: string | null
          headquarters: string | null
          id: string
          image: string | null
          name: string
          region_id: string
          short_name: string
          slug: string
          updated_at: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          founded?: string | null
          headquarters?: string | null
          id?: string
          image?: string | null
          name: string
          region_id?: string
          short_name: string
          slug: string
          updated_at?: string | null
          website?: string | null
        }
        Update: {
          created_at?: string
          founded?: string | null
          headquarters?: string | null
          id?: string
          image?: string | null
          name?: string
          region_id?: string
          short_name?: string
          slug?: string
          updated_at?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "confederations_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      national_teams: {
        Row: {
          age_group: Database["public"]["Enums"]["AgeGroup"]
          created_at: string
          gender: Database["public"]["Enums"]["Gender"]
          id: string
          nation_id: string
          team_type: Database["public"]["Enums"]["NationalTeamType"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          age_group: Database["public"]["Enums"]["AgeGroup"]
          created_at?: string
          gender: Database["public"]["Enums"]["Gender"]
          id?: string
          nation_id: string
          team_type: Database["public"]["Enums"]["NationalTeamType"]
          updated_at?: string | null
        }
        Update: {
          age_group?: Database["public"]["Enums"]["AgeGroup"]
          created_at?: string
          gender?: Database["public"]["Enums"]["Gender"]
          id?: string
          nation_id?: string
          team_type?: Database["public"]["Enums"]["NationalTeamType"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "national_teams_nation_id_fkey"
            columns: ["nation_id"]
            isOneToOne: false
            referencedRelation: "nationalities"
            referencedColumns: ["id"]
          },
        ]
      }
      nationalities: {
        Row: {
          confederation_id: string | null
          created_at: string
          fifa_code: string
          id: string
          image: string | null
          name: string
          slug: string
          subregion_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          confederation_id?: string | null
          created_at?: string
          fifa_code?: string
          id?: string
          image?: string | null
          name: string
          slug: string
          subregion_id?: string | null
          updated_at?: string | null
        }
        Update: {
          confederation_id?: string | null
          created_at?: string
          fifa_code?: string
          id?: string
          image?: string | null
          name?: string
          slug?: string
          subregion_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "nationalities_confederation_id_fkey"
            columns: ["confederation_id"]
            isOneToOne: false
            referencedRelation: "confederations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "nationalities_region_id_fkey"
            columns: ["subregion_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      player_careers: {
        Row: {
          career_type: Database["public"]["Enums"]["CareerType"]
          created_at: string
          id: string
          joined_at: string | null
          left_at: string | null
          player_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          career_type: Database["public"]["Enums"]["CareerType"]
          created_at?: string
          id?: string
          joined_at?: string | null
          left_at?: string | null
          player_id: string
          updated_at?: string | null
        }
        Update: {
          career_type?: Database["public"]["Enums"]["CareerType"]
          created_at?: string
          id?: string
          joined_at?: string | null
          left_at?: string | null
          player_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_careers_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      player_club_team_careers: {
        Row: {
          club_team_id: string | null
          created_at: string
          id: string
          player_career_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          club_team_id?: string | null
          created_at?: string
          id?: string
          player_career_id: string
          updated_at?: string | null
        }
        Update: {
          club_team_id?: string | null
          created_at?: string
          id?: string
          player_career_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_club_team_careers_club_team_id_fkey"
            columns: ["club_team_id"]
            isOneToOne: false
            referencedRelation: "club_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_club_team_careers_player_career_id_fkey"
            columns: ["player_career_id"]
            isOneToOne: true
            referencedRelation: "player_careers"
            referencedColumns: ["id"]
          },
        ]
      }
      player_contracts: {
        Row: {
          contract_end: string
          contract_start: string
          created_at: string
          gross_salary: number | null
          id: string
          net_salary: number | null
          player_club_team_career_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          contract_end: string
          contract_start: string
          created_at?: string
          gross_salary?: number | null
          id?: string
          net_salary?: number | null
          player_club_team_career_id: string
          updated_at?: string | null
        }
        Update: {
          contract_end?: string
          contract_start?: string
          created_at?: string
          gross_salary?: number | null
          id?: string
          net_salary?: number | null
          player_club_team_career_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_contracts_player_club_team_career_id_fkey"
            columns: ["player_club_team_career_id"]
            isOneToOne: false
            referencedRelation: "player_club_team_careers"
            referencedColumns: ["id"]
          },
        ]
      }
      player_market_values: {
        Row: {
          created_at: string
          date: string
          id: string
          market_value: number
          player_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          market_value: number
          player_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          market_value?: number
          player_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_market_values_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      player_national_team_careers: {
        Row: {
          created_at: string
          id: string
          national_team_id: string
          player_career_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          national_team_id: string
          player_career_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          national_team_id?: string
          player_career_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_national_team_careers_national_team_id_fkey"
            columns: ["national_team_id"]
            isOneToOne: false
            referencedRelation: "national_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_national_team_careers_player_career_id_fkey"
            columns: ["player_career_id"]
            isOneToOne: true
            referencedRelation: "player_careers"
            referencedColumns: ["id"]
          },
        ]
      }
      player_nationalities: {
        Row: {
          created_at: string
          display_order: number
          id: string
          nation_id: string
          player_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order: number
          id?: string
          nation_id: string
          player_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          nation_id?: string
          player_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_nationalities_nationality_id_fkey"
            columns: ["nation_id"]
            isOneToOne: false
            referencedRelation: "nationalities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_nationalities_player_id_fkey1"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
        ]
      }
      player_positions: {
        Row: {
          created_at: string
          display_order: number
          id: string
          player_id: string
          position_id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order: number
          id?: string
          player_id?: string
          position_id?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          player_id?: string
          position_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_positions_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "player_positions_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      player_shirt_numbers: {
        Row: {
          created_at: string
          end_date: string | null
          id: string
          player_career_id: string
          shirt_number: number
          start_date: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date?: string | null
          id?: string
          player_career_id: string
          shirt_number: number
          start_date: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          end_date?: string | null
          id?: string
          player_career_id?: string
          shirt_number?: number
          start_date?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_shirt_numbers_player_career_id_fkey"
            columns: ["player_career_id"]
            isOneToOne: false
            referencedRelation: "player_careers"
            referencedColumns: ["id"]
          },
        ]
      }
      player_transfers: {
        Row: {
          created_at: string
          from_club_team_id: string | null
          id: string
          player_club_team_career_id: string
          to_club_team_id: string | null
          transfer_date: string
          transfer_fee: number | null
          transfer_type: Database["public"]["Enums"]["TransferType"]
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          from_club_team_id?: string | null
          id?: string
          player_club_team_career_id: string
          to_club_team_id?: string | null
          transfer_date: string
          transfer_fee?: number | null
          transfer_type: Database["public"]["Enums"]["TransferType"]
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          from_club_team_id?: string | null
          id?: string
          player_club_team_career_id?: string
          to_club_team_id?: string | null
          transfer_date?: string
          transfer_fee?: number | null
          transfer_type?: Database["public"]["Enums"]["TransferType"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "player_transfers_player_club_team_career_id_fkey"
            columns: ["player_club_team_career_id"]
            isOneToOne: true
            referencedRelation: "player_club_team_careers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transfers_from_club_team_id_fkey"
            columns: ["from_club_team_id"]
            isOneToOne: false
            referencedRelation: "club_teams"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transfers_to_club_team_id_fkey"
            columns: ["to_club_team_id"]
            isOneToOne: false
            referencedRelation: "club_teams"
            referencedColumns: ["id"]
          },
        ]
      }
      players: {
        Row: {
          created_at: string
          dob: string
          full_name: string
          height: number
          id: string
          image: string | null
          market_value: number | null
          pob: string
          preferred_foot: string
          short_name: string
          slug: string
          updated_at: string | null
          weight: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dob: string
          full_name: string
          height: number
          id?: string
          image?: string | null
          market_value?: number | null
          pob: string
          preferred_foot: string
          short_name: string
          slug: string
          updated_at?: string | null
          weight: number
        }
        Update: {
          created_at?: string
          dob?: string
          full_name?: string
          height?: number
          id?: string
          image?: string | null
          market_value?: number | null
          pob?: string
          preferred_foot?: string
          short_name?: string
          slug?: string
          updated_at?: string | null
          weight?: number
        }
        Relationships: []
      }
      position_categories: {
        Row: {
          created_at: string
          display_order: number
          id: string
          name: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order: number
          id?: string
          name: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      positions: {
        Row: {
          created_at: string
          display_order: number
          id: string
          name: string
          position_category_id: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_order: number
          id?: string
          name: string
          position_category_id: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          display_order?: number
          id?: string
          name?: string
          position_category_id?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "positions_position_category_id_fkey"
            columns: ["position_category_id"]
            isOneToOne: false
            referencedRelation: "position_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          name: string
          role: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id: string
          name: string
          role?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string
          role?: string
        }
        Relationships: []
      }
      regions: {
        Row: {
          created_at: string
          id: string
          image: string | null
          name: string
          parent_region_id: string | null
          region_type: string
          slug: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image?: string | null
          name: string
          parent_region_id?: string | null
          region_type: string
          slug: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          image?: string | null
          name?: string
          parent_region_id?: string | null
          region_type?: string
          slug?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "regions_parent_region_id_fkey"
            columns: ["parent_region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_player_club_team_career_trx: {
        Args: {
          p_career: Json
          p_club_team_id: string
          p_contracts: Json
          p_player_id: string
          p_shirt_numbers: Json
          p_transfer: Json
        }
        Returns: string
      }
      create_player_national_team_careers_trx: {
        Args: { p_careers: Json; p_player_id: string }
        Returns: undefined
      }
      get_club_team_detail: {
        Args: { p_club_team_id: string }
        Returns: {
          age_group: string
          average_age: number
          foreigners_amount: number
          foreigners_percentage: number
          id: string
          image_url: string
          name: string
          senior_national_team_players: number
          squad_size: number
          squad_type: string
          total_market_value: number
        }[]
      }
      get_club_team_name:
        | {
            Args: {
              p_age_group: Database["public"]["Enums"]["AgeGroup"]
              p_gender: Database["public"]["Enums"]["Gender"]
              p_short_name: string
              p_squad_type: Database["public"]["Enums"]["SquadType"]
            }
            Returns: string
          }
        | {
            Args: {
              p_age_group: string
              p_gender: Database["public"]["Enums"]["Gender"]
              p_short_name: string
              p_squad_type: Database["public"]["Enums"]["SquadType"]
            }
            Returns: string
          }
        | {
            Args: {
              p_age_group: string
              p_gender: string
              p_short_name: string
              p_squad_type: string
            }
            Returns: string
          }
      get_club_team_options: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          image: string
          name: string
        }[]
      }
      get_club_team_summary: {
        Args: { p_club_team_id: string }
        Returns: {
          age_group: string
          average_age: number
          foreigners_amount: number
          foreigners_percentage: number
          gender: string
          id: string
          image: string
          name: string
          senior_national_team_players: number
          squad_size: number
          squad_type: string
          total_market_value: number
        }[]
      }
      get_club_teams_for_edit: {
        Args: { p_club_id: string }
        Returns: {
          age_group: string
          gender: string
          id: string
          squad_type: string
        }[]
      }
      get_clubs: {
        Args: {
          p_limit?: number
          p_nation_id?: string
          p_page?: number
          p_search?: string
          p_sort_by?: string
          p_sort_order?: string
        }
        Returns: {
          id: string
          image: string
          nationality_image: string
          nationality_name: string
          short_name: string
          slug: string
          total_count: number
        }[]
      }
      get_contract_expiring_players: {
        Args: {
          p_club_team_id?: string
          p_end_of_contract_year?: number
          p_limit?: number
          p_nation_id?: string
          p_page?: number
          p_position_id?: string
          p_search?: string
          p_sort_by?: string
          p_sort_order?: string
        }
        Returns: {
          club_team_shirt_number: number
          current_club_team_image: string
          current_club_team_name: string
          current_nationality_image: string
          current_nationality_name: string
          dob: string
          id: string
          image: string
          main_position_display_order: number
          main_position_id: string
          main_position_name: string
          market_value: number
          national_team_shirt_number: number
          position_category_display_order: number
          position_category_id: string
          position_category_name: string
          short_name: string
          slug: string
          total_count: number
        }[]
      }
      get_grouped_players: {
        Args: {
          p_club_team_id?: string
          p_nation_id?: string
          p_national_team_id?: string
          p_position_id?: string
          p_search?: string
          p_sort_by?: string
          p_sort_order?: string
        }
        Returns: {
          club_team_shirt_number: number
          current_club_team_image: string
          current_club_team_name: string
          current_nationality_image: string
          current_nationality_name: string
          dob: string
          id: string
          image: string
          main_position_display_order: number
          main_position_id: string
          main_position_name: string
          market_value: number
          national_team_shirt_number: number
          position_category_display_order: number
          position_category_id: string
          position_category_name: string
          short_name: string
          slug: string
        }[]
      }
      get_national_team_name: {
        Args: {
          p_age_group: Database["public"]["Enums"]["AgeGroup"]
          p_gender: Database["public"]["Enums"]["Gender"]
          p_name: string
          p_team_type: Database["public"]["Enums"]["NationalTeamType"]
        }
        Returns: string
      }
      get_national_team_options: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          image: string
          name: string
        }[]
      }
      get_national_team_summary: {
        Args: { p_national_team_id: string }
        Returns: {
          age_group: string
          average_age: number
          confederation_id: string
          confederation_image: string
          confederation_name: string
          foreigners_amount: number
          foreigners_percentage: number
          gender: string
          id: string
          image: string
          name: string
          squad_size: number
          team_type: string
          total_market_value: number
        }[]
      }
      get_national_teams_for_edit: {
        Args: { p_nation_id: string }
        Returns: {
          age_group: string
          gender: string
          id: string
          team_type: string
        }[]
      }
      get_nationalities: {
        Args: {
          p_confederation_id?: string
          p_limit?: number
          p_page?: number
          p_region_id?: string
          p_search?: string
          p_sort_by?: string
          p_sort_order?: string
          p_subregion_id?: string
        }
        Returns: {
          confederation_image: string
          confederation_name: string
          fifa_code: string
          id: string
          image: string
          name: string
          region_image: string
          region_name: string
          slug: string
          subregion_image: string
          subregion_name: string
          total_count: number
        }[]
      }
      get_nationality_detail: {
        Args: { p_nationality_id: string }
        Returns: {
          confederation_image: string
          confederation_name: string
          fifa_code: string
          id: string
          image: string
          name: string
          region_image: string
          region_name: string
          slug: string
          subregion_image: string
          subregion_name: string
        }[]
      }
      get_player_market_values: {
        Args: {
          p_player_id?: string
          p_sort_by?: string
          p_sort_order?: string
        }
        Returns: {
          club_team_image: string
          club_team_name: string
          date: string
          id: string
          market_value: number
          player_age: number
        }[]
      }
      get_player_nationalities: {
        Args: { p_player_id?: string }
        Returns: {
          display_order: number
          id: string
          image: string
          name: string
        }[]
      }
      get_player_positions: {
        Args: { p_player_id?: string }
        Returns: {
          display_order: number
          id: string
          position_category_display_order: number
          position_category_id: string
          position_category_name: string
          position_display_order: number
          position_id: string
          position_name: string
        }[]
      }
      get_player_profile: {
        Args: { p_player_id: string }
        Returns: {
          contract_expires: string
          current_club_team_image: string
          current_club_team_name: string
          dob: string
          full_name: string
          height: number
          joined_at: string
          last_contract_extension: string
          main_position: string
          market_value: number
          pob: string
          preferred_foot: string
          weight: number
        }[]
      }
      get_player_summary: {
        Args: { p_player_id: string }
        Returns: {
          club_team_shirt_number: number
          contract_end: string
          current_club_team_image: string
          current_club_team_name: string
          current_national_team_image: string
          current_national_team_name: string
          current_nationality_image: string
          current_nationality_name: string
          dob: string
          height: number
          image: string
          joined_at: string
          main_position: string
          market_value: number
          national_team_shirt_number: number
          pob: string
          short_name: string
        }[]
      }
      get_players: {
        Args: {
          p_club_team_id?: string
          p_limit?: number
          p_nation_id?: string
          p_page?: number
          p_position_id?: string
          p_search?: string
          p_sort_by?: string
          p_sort_order?: string
        }
        Returns: {
          club_team_shirt_number: number
          current_club_team_image: string
          current_club_team_name: string
          current_nationality_image: string
          current_nationality_name: string
          dob: string
          id: string
          image: string
          main_position_display_order: number
          main_position_id: string
          main_position_name: string
          market_value: number
          national_team_shirt_number: number
          position_category_display_order: number
          position_category_id: string
          position_category_name: string
          short_name: string
          slug: string
          total_count: number
        }[]
      }
      is_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_content_manager: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_system_manager: { Args: Record<PropertyKey, never>; Returns: boolean }
      normalize_position_category_display_order: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      normalize_position_display_order: {
        Args: { p_position_category_id: string }
        Returns: undefined
      }
      reorder_position_categories: {
        Args: { p_position_category_ids: string[] }
        Returns: undefined
      }
      reorder_positions: {
        Args: { p_position_category_id: string; p_position_ids: string[] }
        Returns: undefined
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      unaccent: { Args: { "": string }; Returns: string }
      update_player_club_team_career_trx: {
        Args: {
          p_career: Json
          p_club_team_id: string
          p_contracts: Json
          p_player_club_team_career_id: string
          p_player_id: string
          p_shirt_numbers: Json
          p_transfer: Json
        }
        Returns: string
      }
      update_player_national_team_career_trx: {
        Args: {
          p_career: Json
          p_national_team_id: string
          p_player_id: string
          p_player_national_team_career_id: string
          p_shirt_numbers?: Json
        }
        Returns: string
      }
      update_position: {
        Args: {
          p_name: string
          p_position_category_id: string
          p_position_id: string
          p_slug: string
        }
        Returns: undefined
      }
      upsert_club_teams_trx: {
        Args: { p_club_id: string; p_club_teams: Json }
        Returns: undefined
      }
      upsert_club_trx: {
        Args: { p_club: Json; p_club_id: string; p_club_slug: string }
        Returns: string
      }
      upsert_national_teams_trx: {
        Args: { p_nation_id: string; p_national_teams: Json }
        Returns: undefined
      }
      upsert_nationality_trx: {
        Args: {
          p_nationality: Json
          p_nationality_id: string
          p_nationality_slug: string
        }
        Returns: string
      }
      upsert_player_market_value_trx: {
        Args: { p_market_values: Json; p_player_id: string }
        Returns: undefined
      }
    }
    Enums: {
      AgeGroup:
        | "SENIOR"
        | "U23"
        | "U21"
        | "U20"
        | "U19"
        | "U18"
        | "U17"
        | "U16"
        | "U15"
        | "YOUTH"
      CareerType: "CLUB_TEAM" | "NATIONAL_TEAM"
      Gender: "MEN" | "WOMEN"
      NationalTeamType: "STANDARD" | "OLYMPIC"
      SquadType: "FIRST_TEAM" | "B_TEAM" | "RESERVE" | "ACADEMY"
      TransferType:
        | "TRANSFER"
        | "LOAN"
        | "LOAN_RETURN"
        | "FREE"
        | "RELEASED"
        | "YOUTH_PROMOTION"
        | "RETIRED"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      AgeGroup: [
        "SENIOR",
        "U23",
        "U21",
        "U20",
        "U19",
        "U18",
        "U17",
        "U16",
        "U15",
        "YOUTH",
      ],
      CareerType: ["CLUB_TEAM", "NATIONAL_TEAM"],
      Gender: ["MEN", "WOMEN"],
      NationalTeamType: ["STANDARD", "OLYMPIC"],
      SquadType: ["FIRST_TEAM", "B_TEAM", "RESERVE", "ACADEMY"],
      TransferType: [
        "TRANSFER",
        "LOAN",
        "LOAN_RETURN",
        "FREE",
        "RELEASED",
        "YOUTH_PROMOTION",
        "RETIRED",
      ],
    },
  },
} as const
