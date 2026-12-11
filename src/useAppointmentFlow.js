import { ref } from 'vue'

export const actionLabel = (a) => (a.isEval ? '开始评估' : '开始服务')
export const recordLabel = (a) => (a.isEval ? '填写评估资料' : '填写康复纪要')
export const statusTag = { 待服务: '', 服务中: 'tag-blue', 待核销: 'tag-gold', 已完成: 'tag-gray' }

export function useAppointmentFlow(nav, { onNoteSubmitted } = {}) {
  const dialog = ref(null)
  const scanFor = ref(null)
  const noteFor = ref(null)
  const note = ref({ content: '', advice: '' })
  const summaryFor = ref(null)
  const summary = ref({ progress: '', plan: '' })
  const uploadFor = ref(null)

  function askStart(a) {
    const kind = a.isEval ? '评估' : '服务'
    dialog.value = {
      title: `确认${actionLabel(a)}`,
      message: `${a.name} · ${a.svc}\n确认客户已到店，开始后将记录${kind}开始时间。`,
      confirmText: actionLabel(a),
      run: () => {
        a.status = '服务中'
        nav.toast(`${kind}已开始，完成后请${a.isNutrition ? '上传评估报告' : recordLabel(a)}`)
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
    if (a.needSummary && !a.summaryDone) return nav.toast('本疗程已到小结节点，请先填写康复小结')
    a.status = a.redeemed ? '已完成' : '待核销'
    noteFor.value = null
    onNoteSubmitted?.(a)
    nav.toast(a.redeemed ? '康复纪要已提交，服务已完成' : '康复纪要已提交，请扫码核销订单')
  }

  function fillSummary(a) {
    summary.value = { progress: '', plan: '' }
    summaryFor.value = a
  }
  function submitSummary() {
    if (!summary.value.progress.trim()) return nav.toast('请填写阶段康复效果')
    summaryFor.value.summaryDone = true
    summaryFor.value = null
    nav.toast('康复小结已提交，已同步至客户康复档案')
  }

  function copyLink(a) {
    navigator.clipboard?.writeText(`https://lflx.example.com/nutrition/${a.id}`).catch(() => {})
    nav.toast('复制成功')
  }
  function openUpload(a) {
    uploadFor.value = a
  }
  function submitUpload(file) {
    const a = uploadFor.value
    a.nutritionReport = file.name
    a.status = a.redeemed ? '已完成' : '待核销'
    uploadFor.value = null
    nav.toast(a.redeemed ? '报告上传成功，订单已完成' : '报告上传成功，等待核销')
  }

  return {
    dialog, scanFor, noteFor, note, summaryFor, summary, uploadFor,
    askStart, confirmDialog, openScan, confirmRedeem, fillRecord, submitNote,
    fillSummary, submitSummary, copyLink, openUpload, submitUpload,
  }
}
