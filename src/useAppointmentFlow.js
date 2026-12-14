import { ref } from 'vue'

export const actionLabel = (a) => (a.isEval ? '开始评估' : '开始服务')
export const recordLabel = (a) => (a.isEval ? '填写评估资料' : a.needSummary ? '填写康复小结' : '填写康复纪要')
export const statusTag = { 待服务: '', 服务中: 'tag-blue', 待核销: 'tag-gold', 已完成: 'tag-gray' }

export function useAppointmentFlow(nav, { src } = {}) {
  const dialog = ref(null)
  const scanFor = ref(null)
  const uploadFor = ref(null)

  function askStart(a) {
    const kind = a.isEval ? '评估' : '服务'
    dialog.value = {
      title: `确认${actionLabel(a)}`,
      message: `${a.name} · ${a.svc}\n确认客户已到店，开始后将记录${kind}开始时间。`,
      confirmText: actionLabel(a),
      run: () => {
        a.status = '服务中'
        if (a.isEval && !a.isNutrition) {
          nav.toast('评估已开始，请填写评估资料')
          return nav.go('assessmentForm', { order: a.id })
        }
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

  const srcOf = () => (typeof src === 'function' ? src() : src) || 't'
  function fillRecord(a) {
    if (a.isEval) return nav.go('assessmentForm', { order: a.id })
    nav.go('rehabForm', { kind: 'note', id: a.id, src: srcOf() })
  }
  function fillSummary(a) {
    nav.go('rehabForm', { kind: 'summary', id: a.id, src: srcOf() })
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
    dialog, scanFor, uploadFor,
    askStart, confirmDialog, openScan, confirmRedeem, fillRecord,
    fillSummary, copyLink, openUpload, submitUpload,
  }
}
