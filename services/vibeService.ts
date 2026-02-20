
import { supabase } from './supabase';
import { HtmlSnippet, SchoolLevel, AppType } from '../types';

const TABLE_NAME = 'vibes';

export const vibeService = {
    async getVibes(): Promise<HtmlSnippet[]> {
        const { data, error } = await supabase
            .from(TABLE_NAME)
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching vibes:', error);
            return [];
        }

        return (data || []).map(item => ({
            id: item.id,
            title: item.title,
            description: item.description,
            category: item.category,
            level: item.level as SchoolLevel,
            grade: item.grade,
            aiTool: item.ai_tool,
            prompt: item.prompt,
            code: item.code,
            teacherName: item.teacher_name,
            createdAt: new Date(item.created_at).getTime(),
            tags: item.tags || [],
            viewCount: item.view_count || 0,
            appType: item.app_type as AppType || 'CODE',
            externalUrl: item.external_url
        }));
    },

    async createVibe(vibe: Omit<HtmlSnippet, 'id' | 'createdAt' | 'viewCount'>): Promise<HtmlSnippet | null> {
        const { data, error } = await supabase
            .from(TABLE_NAME)
            .insert([
                {
                    title: vibe.title,
                    description: vibe.description,
                    category: vibe.category,
                    level: vibe.level,
                    grade: vibe.grade,
                    ai_tool: vibe.aiTool,
                    prompt: vibe.prompt,
                    code: vibe.code,
                    teacher_name: vibe.teacherName,
                    tags: vibe.tags,
                    view_count: 0,
                    app_type: vibe.appType,
                    external_url: vibe.externalUrl
                }
            ])
            .select()
            .single();

        if (error) {
            console.error('Error creating vibe:', error);
            return null;
        }

        return {
            id: data.id,
            title: data.title,
            description: data.description,
            category: data.category,
            level: data.level as SchoolLevel,
            grade: data.grade,
            aiTool: data.ai_tool,
            prompt: data.prompt,
            code: data.code,
            teacherName: data.teacher_name,
            createdAt: new Date(data.created_at).getTime(),
            tags: data.tags || [],
            viewCount: data.view_count || 0,
            appType: data.app_type as AppType,
            externalUrl: data.external_url
        };
    },

    async updateViewCount(id: string, newCount: number): Promise<void> {
        const { error } = await supabase
            .from(TABLE_NAME)
            .update({ view_count: newCount })
            .eq('id', id);

        if (error) {
            console.error('Error updating view count:', error);
        }
    }
};
