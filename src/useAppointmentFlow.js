import { ref } from 'vue'

export const actionLabel = (a) => (a.isEval ? '开始评估' : '开始服务')
export const recordLabel = (a) => (a.isEval ? '填写评估资料' : '填写康复纪要')
export const statusTag = { 待服务: '', 服务中: 'tag-blue', 待核销: 'tag-gold', 已完成: 'tag-gray' }

export function useAppointmentFlow(nav, { onNoteSubmitted } = {}) {
  const dialog = ref(null)
  const scanFor = ref(null)
  const noteFor = ref(null)
  const note = ref({ content: '', advice: '' })

  function askStart(a) {
    const kind = a.isEval ? '评估' : '服务'
    dialog.value = {
      title: `确认${actionLabel(a)}`,
      message: `${a.name} · ${a.svc}\n确认客户已到店，开始后将记录${kind}开始时间。`,
      confirmText: actionLabel(a),
      run: () => {
        a.status = '服务中'
        nav.toast(`${kind}已开始，完成后请${recordLabel(a)}`)
      },
    }
  }
  function confirmDialog() {
    dialog.value?.run()
    dialog.value = null
  }

  function openScan(a) {
    scanFor.value = a
  }
  function confirmRedeem() {
    const a = scanFor.value
    a.redeemed = true
    if (a.used < a.total) a.used++
    if (a.status === '待核销') a.status = '已完成'
    scanFor.value = null
    nav.toast(`订单 ${a.id} 已核销`)
  }

  function fillRecord(a) {
    if (a.isEval) return nav.go('assessmentForm', { order: a.id })
    note.value = { content: '', advice: '' }
    noteFor.value = a
  }
  function submitNote() {
    if (!note.value.content.trim()) return nav.toast('请填写本次康复内容')
    const a = noteFor.value
    a.status = a.redeemed ? '已完成' : '待核销'
    noteFor.value = null
    onNoteSubmitted?.(a)
    nav.toast(a.redeemed ? '康复纪要已提交，服务已完成' : '康复纪要已提交，请扫码核销订单')
  }

  return { dialog, scanFor, noteFor, note, askStart, confirmDialog, openScan, confirmRedeem, fillRecord, submitNote }
}
