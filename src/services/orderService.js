import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { mockOrders, STATUS } from '@/data/mockOrders'

// Desde 12/2026 o site público não cria nem consulta pedidos: as vendas da
// camisa 2026 terminaram e esta camada só atende o painel admin, que segue
// consultando e editando o histórico. O fluxo antigo (createOrder,
// getOrderByNumber, comprovante, cartão InfinitePay) está no commit f4547aa.
let localOrders = [...mockOrders]

export const orderService = {
  async getOrderById(id) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('pedidos')
        .select('*')
        .eq('id', id)
        .single()
      if (error) throw error
      return data
    }
    return localOrders.find(o => o.id === id) || null
  },

  async getAllOrders(filters = {}) {
    if (isSupabaseConfigured) {
      let query = supabase.from('pedidos').select('*').order('createdAt', { ascending: false })
      if (filters.status) query = query.eq('status', filters.status)
      if (filters.formaPagamento) query = query.eq('formaPagamento', filters.formaPagamento)
      if (filters.search) {
        query = query.or(
          `nome.ilike.%${filters.search}%,numeroPedido.ilike.%${filters.search}%,congregacao.ilike.%${filters.search}%`
        )
      }
      const { data, error } = await query
      if (error) throw error
      return data
    }

    let orders = [...localOrders].reverse()
    if (filters.status) orders = orders.filter(o => o.status === filters.status)
    if (filters.search) {
      const s = filters.search.toLowerCase()
      orders = orders.filter(o =>
        o.nome.toLowerCase().includes(s) ||
        o.numeroPedido.toLowerCase().includes(s) ||
        o.congregacao.toLowerCase().includes(s) ||
        o.telefone.includes(s)
      )
    }
    if (filters.formaPagamento) {
      orders = orders.filter(o => o.formaPagamento === filters.formaPagamento)
    }
    return orders
  },

  // Ponto único de confirmação de pagamento (ex.: PAGAMENTO_APROVADO).
  // Uma futura integração com Gateway PIX (webhook) deve chamar este método
  // diretamente, sem depender do envio de comprovante.
  async updateOrderStatus(id, status) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('pedidos')
        .update({ status })
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      return data
    }
    const idx = localOrders.findIndex(o => o.id === id)
    if (idx === -1) throw new Error('Pedido não encontrado')
    localOrders[idx] = { ...localOrders[idx], status }
    return localOrders[idx]
  },

  async updateOrder(id, updates) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('pedidos')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      return data
    }
    const idx = localOrders.findIndex(o => o.id === id)
    if (idx === -1) throw new Error('Pedido não encontrado')
    localOrders[idx] = { ...localOrders[idx], ...updates }
    return localOrders[idx]
  },

  async deleteOrder(id) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('pedidos').delete().eq('id', id)
      if (error) throw error
      return true
    }
    const idx = localOrders.findIndex(o => o.id === id)
    if (idx === -1) throw new Error('Pedido não encontrado')
    localOrders.splice(idx, 1)
    return true
  },

  async getDashboardStats() {
    const orders = await this.getAllOrders()
    const total = orders.length
    const totalVendido = orders.reduce((s, o) => s + o.quantidade, 0)
    const aguardandoPagamento = orders.filter(o => o.status === STATUS.AGUARDANDO_PAGAMENTO).length
    const comprovantesEnviados = orders.filter(o => o.comprovante !== null).length
    const aprovados = orders.filter(o =>
      o.status === STATUS.PAGAMENTO_APROVADO ||
      o.status === STATUS.SEPARADO_RETIRADA ||
      o.status === STATUS.ENTREGUE
    ).length
    const receitaTotal = orders.reduce((s, o) => s + o.valor, 0)
    return { total, totalVendido, aguardandoPagamento, comprovantesEnviados, aprovados, receitaTotal }
  },
}
