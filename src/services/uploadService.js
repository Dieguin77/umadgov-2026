import { supabase, isSupabaseConfigured, STORAGE_BUCKET } from '@/lib/supabase'

// Só o painel admin usa este serviço (ver e apagar comprovantes antigos).
// O envio pelo site foi desligado em 20/09/2026 e removido em 12/2026.
export const uploadService = {
  async getComprovanteUrl(filePath) {
    if (!filePath) return null

    if (filePath.startsWith('mock/')) {
      return null
    }

    if (isSupabaseConfigured) {
      const { data, error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .createSignedUrl(filePath, 3600)

      if (error) {
        console.error('[uploadService] erro ao gerar URL do comprovante', error)
        return null
      }
      return data?.signedUrl || null
    }

    return null
  },

  async deleteComprovante(filePath) {
    if (!filePath || filePath.startsWith('mock/')) return true

    if (isSupabaseConfigured) {
      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .remove([filePath])
      if (error) throw error
    }
    return true
  },
}
