import { supabase } from '@/lib/supabase';
import { Roadmap, RoadmapNode, Resource } from '@/types';

export interface ScrapedRoadmap {
  title: string;
  sourceUrl: string;
  nodes: RoadmapNode[];
}

class RoadmapService {
  async scrapeFromUrl(url: string): Promise<ScrapedRoadmap> {
    const { data, error } = await supabase.functions.invoke('scrape-roadmap', {
      body: { url },
    });

    if (error) {
      throw error;
    }

    return data;
  }

  async searchRoadmaps(query: string): Promise<Roadmap[]> {
    const { data, error } = await supabase
      .from('roadmaps')
      .select('*')
      .ilike('title', `%${query}%`)
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data || [];
  }

  async getRoadmapById(id: string): Promise<Roadmap | null> {
    const { data, error } = await supabase
      .from('roadmaps')
      .select('*, roadmap_nodes(*)')
      .eq('id', id)
      .single();

    if (error) {
      throw error;
    }

    return data;
  }

  async saveRoadmap(roadmap: ScrapedRoadmap): Promise<Roadmap> {
    const { data, error } = await supabase
      .from('roadmaps')
      .insert({
        title: roadmap.title,
        source_url: roadmap.sourceUrl,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    // Save nodes
    const nodesToInsert = roadmap.nodes.map((node, index) => ({
      roadmap_id: data.id,
      title: node.title,
      description: node.description,
      parent_id: node.parent_id,
      dependencies: node.dependencies,
      order: index,
    }));

    if (nodesToInsert.length > 0) {
      await supabase.from('roadmap_nodes').insert(nodesToInsert);
    }

    return data;
  }

  async extractKnowledgeGraph(roadmapId: string) {
    const { data, error } = await supabase.functions.invoke('extract-knowledge-graph', {
      body: { roadmapId },
    });

    if (error) {
      throw error;
    }

    return data;
  }

  // Common roadmap sources
  static ROADMAP_SOURCES = {
    ROADMAP_SH: 'https://roadmap.sh',
    GITHUB_DOCS: 'https://docs.github.com',
    MDN: 'https://developer.mozilla.org',
    REACT_DOCS: 'https://react.dev',
    NEXTJS_DOCS: 'https://nextjs.org/docs',
  };
}

export const roadmapService = new RoadmapService();
