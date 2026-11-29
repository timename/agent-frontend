<script setup>
import { computed, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  ArrowRight,
  ChatDotRound,
  CircleCheck,
  Clock,
  Collection,
  DocumentAdd,
  Tickets,
  UserFilled,
  WarningFilled,
} from '@element-plus/icons-vue'

const language = ref('zh')
const ticketFilter = ref('all')
const createDialogVisible = ref(false)
const createFormRef = ref()
const ticketForm = reactive({
  subject: '',
  category: '',
  description: '',
})
const languageOptions = [
  { label: '中', value: 'zh' },
  { label: 'EN', value: 'en' },
]

const messages = {
  zh: {
    brandName: '运维服务台',
    brandCaption: 'IT SERVICE OPERATIONS',
    navigation: '工作空间',
    nav: {
      tickets: '工单列表',
      submit: '提交工单',
      knowledge: '知识库管理',
      assistant: 'AI 助手',
    },
    pendingAction: '立即处理',
    allTickets: '显示全部',
    pendingFilterActive: '当前仅显示待受理工单',
    moduleUnavailable: '该功能页面尚未接入，当前仅提供界面预览。',
    dialogEyebrow: 'NEW SERVICE REQUEST',
    dialogTitle: '创建新工单',
    subjectLabel: '问题主题',
    subjectPlaceholder: '简要描述遇到的问题',
    categoryLabel: '问题类别',
    categoryPlaceholder: '请选择问题类别',
    categories: {
      network: '网络与连接',
      account: '账号与访问',
      device: '设备与资源',
      system: '系统服务',
      other: '其他问题',
    },
    descriptionLabel: '问题描述',
    descriptionPlaceholder: '请补充问题现象、影响范围和已尝试的处理方式',
    subjectRequired: '请填写问题主题',
    categoryRequired: '请选择问题类别',
    descriptionRequired: '请填写问题描述',
    cancel: '取消',
    confirmSubmit: '提交工单',
    demoFormNotice: '这是界面演示表单，提交后不会保存或创建真实工单。',
    demoSubmitNotice: '表单校验通过；演示版本尚未连接工单服务，内容未保存。',
    serviceOnline: '服务台运行正常',
    systemName: 'IT 运维智能工单系统',
    systemCaption: '服务请求与支持中心',
    administrator: '系统管理员',
    role: '运维支持',
    languageLabel: '界面语言',
    workspace: '工作台',
    overview: '工单总览',
    overviewCaption: '集中查看服务请求、处理进度与支持资源。',
    sampleData: '演示数据',
    statusOnline: '服务运行正常',
    metrics: [
      {
        label: '待处理工单',
        value: '12',
        note: '等待支持团队响应',
        icon: WarningFilled,
        tone: 'amber',
      },
      {
        label: '处理中',
        value: '08',
        note: '正在跟进的服务请求',
        icon: Clock,
        tone: 'slate',
      },
      {
        label: '今日已解决',
        value: '24',
        note: '今天完成的工单',
        icon: CircleCheck,
        tone: 'sage',
      },
    ],
    recentEyebrow: 'TICKET QUEUE',
    recentTitle: '近期工单',
    viewAll: '查看全部',
    columns: {
      id: '工单编号',
      subject: '问题描述',
      requester: '提交人',
      updated: '更新时间',
      priority: '优先级',
      status: '状态',
    },
    status: {
      pending: '待受理',
      processing: '处理中',
      resolved: '已解决',
    },
    priority: {
      high: '高',
      normal: '普通',
      low: '低',
    },
    tickets: [
      {
        id: 'SR-2048',
        subject: '办公网络间歇性中断',
        category: '网络与连接',
        requester: '林晓',
        updated: '10:32',
        status: 'processing',
        priority: 'high',
      },
      {
        id: 'SR-2047',
        subject: 'VPN 客户端无法连接',
        category: '账号与访问',
        requester: '周遥',
        updated: '10:18',
        status: 'pending',
        priority: 'normal',
      },
      {
        id: 'SR-2046',
        subject: '研发环境磁盘空间告警',
        category: '设备与资源',
        requester: '陈立',
        updated: '09:54',
        status: 'processing',
        priority: 'high',
      },
      {
        id: 'SR-2045',
        subject: '申请新增项目知识库',
        category: '系统服务',
        requester: '许宁',
        updated: '09:26',
        status: 'resolved',
        priority: 'low',
      },
    ],
    requestEyebrow: 'REQUEST SUPPORT',
    requestTitle: '需要 IT 支持？',
    requestDescription: '提交遇到的问题与影响范围，支持团队会根据优先级跟进。',
    submitAction: '创建新工单',
    responseTitle: '处理进度',
    responseDescription: '提交后可在工单列表中查看最新状态。',
    updatedAt: '最近同步 10:42',
    footerLabel: 'INTERNAL SERVICE DESK',
  },
  en: {
    brandName: 'Service Desk',
    brandCaption: 'IT SERVICE OPERATIONS',
    navigation: 'WORKSPACE',
    nav: {
      tickets: 'Ticket list',
      submit: 'Submit a ticket',
      knowledge: 'Knowledge base',
      assistant: 'AI assistant',
    },
    pendingAction: 'Process now',
    allTickets: 'Show all',
    pendingFilterActive: 'Showing pending tickets only',
    moduleUnavailable: 'This module is not connected yet. This is a UI preview.',
    dialogEyebrow: 'NEW SERVICE REQUEST',
    dialogTitle: 'Create a ticket',
    subjectLabel: 'Issue title',
    subjectPlaceholder: 'Briefly describe the issue',
    categoryLabel: 'Issue category',
    categoryPlaceholder: 'Select a category',
    categories: {
      network: 'Network & connectivity',
      account: 'Accounts & access',
      device: 'Devices & resources',
      system: 'System services',
      other: 'Other',
    },
    descriptionLabel: 'Issue details',
    descriptionPlaceholder: 'Include symptoms, impact and steps already tried',
    subjectRequired: 'Enter an issue title',
    categoryRequired: 'Select an issue category',
    descriptionRequired: 'Enter issue details',
    cancel: 'Cancel',
    confirmSubmit: 'Submit ticket',
    demoFormNotice: 'This is a UI preview. Submitting will not save data or create a real ticket.',
    demoSubmitNotice: 'Validation passed. The demo is not connected to the ticket service, so nothing was saved.',
    serviceOnline: 'Service desk operational',
    systemName: 'IT Service Desk',
    systemCaption: 'Service requests and support',
    administrator: 'System administrator',
    role: 'IT support',
    languageLabel: 'Interface language',
    workspace: 'Workspace',
    overview: 'Ticket overview',
    overviewCaption: 'A clear view of service requests, progress and support resources.',
    sampleData: 'SAMPLE DATA',
    statusOnline: 'All services operational',
    metrics: [
      {
        label: 'Pending tickets',
        value: '12',
        note: 'Awaiting support response',
        icon: WarningFilled,
        tone: 'amber',
      },
      {
        label: 'In progress',
        value: '08',
        note: 'Requests being handled',
        icon: Clock,
        tone: 'slate',
      },
      {
        label: 'Resolved today',
        value: '24',
        note: 'Tickets completed today',
        icon: CircleCheck,
        tone: 'sage',
      },
    ],
    recentEyebrow: 'TICKET QUEUE',
    recentTitle: 'Recent tickets',
    viewAll: 'View all',
    columns: {
      id: 'Ticket ID',
      subject: 'Issue',
      requester: 'Requester',
      updated: 'Updated',
      priority: 'Priority',
      status: 'Status',
    },
    status: {
      pending: 'Pending',
      processing: 'In progress',
      resolved: 'Resolved',
    },
    priority: {
      high: 'High',
      normal: 'Normal',
      low: 'Low',
    },
    tickets: [
      {
        id: 'SR-2048',
        subject: 'Intermittent office network outage',
        category: 'Network & connectivity',
        requester: 'Lin Xiao',
        updated: '10:32',
        status: 'processing',
        priority: 'high',
      },
      {
        id: 'SR-2047',
        subject: 'Unable to connect with the VPN client',
        category: 'Accounts & access',
        requester: 'Zhou Yao',
        updated: '10:18',
        status: 'pending',
        priority: 'normal',
      },
      {
        id: 'SR-2046',
        subject: 'Low disk space alert in the development environment',
        category: 'Devices & resources',
        requester: 'Chen Li',
        updated: '09:54',
        status: 'processing',
        priority: 'high',
      },
      {
        id: 'SR-2045',
        subject: 'Request a new project knowledge base',
        category: 'System services',
        requester: 'Xu Ning',
        updated: '09:26',
        status: 'resolved',
        priority: 'low',
      },
    ],
    requestEyebrow: 'REQUEST SUPPORT',
    requestTitle: 'Need IT support?',
    requestDescription: 'Describe the issue and its impact. The support team will prioritize the request.',
    submitAction: 'Create a ticket',
    responseTitle: 'Track progress',
    responseDescription: 'Check the ticket list for the latest updates after submission.',
    updatedAt: 'Last synced at 10:42',
    footerLabel: 'INTERNAL SERVICE DESK',
  },
}

const t = computed(() => messages[language.value])
const visibleTickets = computed(() => ticketFilter.value === 'pending'
  ? t.value.tickets.filter((ticket) => ticket.status === 'pending')
  : t.value.tickets)
const ticketRules = computed(() => ({
  subject: [{ required: true, message: t.value.subjectRequired, trigger: 'blur' }],
  category: [{ required: true, message: t.value.categoryRequired, trigger: 'change' }],
  description: [{ required: true, message: t.value.descriptionRequired, trigger: 'blur' }],
}))

function ticketStatus(status) {
  return t.value.status[status]
}

function ticketPriority(priority) {
  return t.value.priority[priority]
}

function scrollToTicketQueue() {
  document.getElementById('ticket-queue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function showAllTickets() {
  ticketFilter.value = 'all'
  scrollToTicketQueue()
}

function showPendingTickets() {
  ticketFilter.value = 'pending'
  scrollToTicketQueue()
}

function openCreateDialog() {
  createDialogVisible.value = true
}

function handleNavigation(section) {
  if (section === 'tickets') {
    showAllTickets()
  } else if (section === 'submit') {
    openCreateDialog()
  } else {
    ElMessage.info(t.value.moduleUnavailable)
  }
}

async function submitTicket() {
  const valid = await createFormRef.value?.validate().catch(() => false)
  if (!valid) return

  ElMessage.info(t.value.demoSubmitNotice)
  createDialogVisible.value = false
}

function resetTicketForm() {
  createFormRef.value?.resetFields()
}

function ticketRowClassName({ row }) {
  return ticketFilter.value === 'pending' && row.status === 'pending' ? 'ticket-row--focus' : ''
}
</script>

<template>
  <div class="service-shell" :lang="language === 'zh' ? 'zh-CN' : 'en'">
    <aside class="sidebar">
      <div class="brand-lockup">
        <span class="brand-caption">{{ t.brandCaption }}</span>
        <div class="brand-name">{{ t.brandName }}</div>
      </div>

      <div class="nav-caption">{{ t.navigation }}</div>
      <nav class="side-nav" :aria-label="t.navigation">
        <button type="button" class="nav-item nav-item--active" aria-current="page" @click="handleNavigation('tickets')">
          <el-icon><Tickets /></el-icon>
          <span>{{ t.nav.tickets }}</span>
        </button>
        <button type="button" class="nav-item nav-item--primary" @click="handleNavigation('submit')">
          <el-icon><DocumentAdd /></el-icon>
          <span>{{ t.nav.submit }}</span>
        </button>
        <button type="button" class="nav-item" @click="handleNavigation('knowledge')">
          <el-icon><Collection /></el-icon>
          <span>{{ t.nav.knowledge }}</span>
        </button>
        <button type="button" class="nav-item" @click="handleNavigation('assistant')">
          <el-icon><ChatDotRound /></el-icon>
          <span>{{ t.nav.assistant }}</span>
        </button>
      </nav>

      <div class="sidebar-status">
        <span class="status-dot" aria-hidden="true"></span>
        <span>{{ t.serviceOnline }}</span>
      </div>
    </aside>

    <div class="workspace">
      <header class="topbar">
        <div class="system-heading">
          <span class="system-overline">{{ t.systemCaption }}</span>
          <h1>{{ t.systemName }}</h1>
        </div>

        <div class="topbar-actions">
          <el-segmented
            v-model="language"
            :options="languageOptions"
            size="small"
            class="locale-switch"
            :aria-label="t.languageLabel"
          />
          <div class="account-block">
            <el-avatar :size="36" class="account-avatar">
              <el-icon><UserFilled /></el-icon>
            </el-avatar>
            <div class="account-copy">
              <span class="account-name">{{ t.administrator }}</span>
              <span class="account-role">{{ t.role }}</span>
            </div>
          </div>
        </div>
      </header>

      <main class="page-content">
        <section class="page-intro">
          <div>
            <div class="breadcrumb-line">
              <span>{{ t.workspace }}</span>
              <el-icon><ArrowRight /></el-icon>
              <span class="breadcrumb-current">{{ t.overview }}</span>
            </div>
            <h2>{{ t.overview }}</h2>
            <p class="page-description">{{ t.overviewCaption }}</p>
          </div>
          <div class="intro-meta">
            <el-tag effect="plain" class="sample-tag">{{ t.sampleData }}</el-tag>
            <span class="system-health">
              <span class="status-dot" aria-hidden="true"></span>
              {{ t.statusOnline }}
            </span>
          </div>
        </section>

        <section class="metrics-grid" :aria-label="t.overview">
          <el-card
            v-for="metric in t.metrics"
            :key="metric.label"
            shadow="never"
            class="metric-card"
            :class="`metric-card--${metric.tone}`"
            :role="metric.tone === 'amber' ? 'button' : undefined"
            :tabindex="metric.tone === 'amber' ? 0 : undefined"
            :aria-label="metric.tone === 'amber' ? `${metric.label}: ${metric.value}. ${t.pendingAction}` : undefined"
            @click="metric.tone === 'amber' && showPendingTickets()"
            @keydown.enter="metric.tone === 'amber' && showPendingTickets()"
            @keydown.space.prevent="metric.tone === 'amber' && showPendingTickets()"
          >
            <div class="metric-topline">
              <span class="metric-label">{{ metric.label }}</span>
              <span class="metric-icon">
                <el-icon><component :is="metric.icon" /></el-icon>
              </span>
            </div>
            <div class="metric-value">{{ metric.value }}</div>
            <div class="metric-note">{{ metric.note }}</div>
            <div v-if="metric.tone === 'amber'" class="metric-action">
              {{ t.pendingAction }}
              <el-icon><ArrowRight /></el-icon>
            </div>
          </el-card>
        </section>

        <section class="dashboard-grid">
          <el-card id="ticket-queue" shadow="never" class="recent-card">
            <div class="card-heading">
              <div>
                <span class="section-eyebrow">{{ t.recentEyebrow }}</span>
                <h3>{{ t.recentTitle }}</h3>
              </div>
              <el-button text class="view-all-button" @click="showAllTickets">
                {{ ticketFilter === 'pending' ? t.allTickets : t.viewAll }}
                <el-icon><ArrowRight /></el-icon>
              </el-button>
            </div>

            <div v-if="ticketFilter === 'pending'" class="ticket-filter-note">
              <el-icon><WarningFilled /></el-icon>
              <span>{{ t.pendingFilterActive }}</span>
            </div>

            <div class="ticket-table-wrap" role="region" :aria-label="t.recentTitle" tabindex="0">
              <el-table :data="visibleTickets" :row-class-name="ticketRowClassName" row-key="id" class="ticket-table">
                <el-table-column prop="id" :label="t.columns.id" width="100" />
                <el-table-column :label="t.columns.subject" min-width="210">
                  <template #default="{ row }">
                    <div class="ticket-subject">
                      <span class="subject-title">{{ row.subject }}</span>
                      <span class="subject-category">{{ row.category }}</span>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column prop="requester" :label="t.columns.requester" width="90" />
                <el-table-column prop="updated" :label="t.columns.updated" width="80" />
                <el-table-column :label="t.columns.priority" width="68" align="center">
                  <template #default="{ row }">
                    <span class="priority-label" :class="`priority-label--${row.priority}`">
                      {{ ticketPriority(row.priority) }}
                    </span>
                  </template>
                </el-table-column>
                <el-table-column :label="t.columns.status" width="105" align="right">
                  <template #default="{ row }">
                    <el-tag
                      effect="plain"
                      size="small"
                      class="ticket-status-tag"
                      :class="`ticket-status-tag--${row.status}`"
                    >
                      {{ ticketStatus(row.status) }}
                    </el-tag>
                  </template>
                </el-table-column>
              </el-table>
            </div>

            <div class="table-footer">
              <span class="footer-line"></span>
              <span>{{ t.updatedAt }}</span>
            </div>
          </el-card>

          <el-card shadow="never" class="request-card">
            <div class="request-card-top">
              <span class="section-eyebrow">{{ t.requestEyebrow }}</span>
              <span class="request-icon"><el-icon><DocumentAdd /></el-icon></span>
            </div>
            <h3>{{ t.requestTitle }}</h3>
            <p class="request-description">{{ t.requestDescription }}</p>
            <el-button type="primary" class="submit-button" @click="openCreateDialog">
              <el-icon><DocumentAdd /></el-icon>
              {{ t.submitAction }}
            </el-button>
            <div class="request-divider"></div>
            <div class="response-note">
              <span class="response-icon"><el-icon><Clock /></el-icon></span>
              <div>
                <span class="response-title">{{ t.responseTitle }}</span>
                <span class="response-description">{{ t.responseDescription }}</span>
              </div>
            </div>
          </el-card>
        </section>

        <footer class="page-footer">
          <span>{{ t.footerLabel }}</span>
          <span class="footer-divider"></span>
          <span>{{ t.statusOnline }}</span>
        </footer>
      </main>
    </div>

    <el-dialog
      v-model="createDialogVisible"
      :title="t.dialogTitle"
      width="min(560px, calc(100vw - 32px))"
      class="create-ticket-dialog"
      @closed="resetTicketForm"
    >
      <div class="dialog-eyebrow">{{ t.dialogEyebrow }}</div>
      <el-alert :title="t.demoFormNotice" type="info" :closable="false" show-icon class="dialog-demo-notice" />
      <el-form ref="createFormRef" :model="ticketForm" :rules="ticketRules" label-position="top" class="ticket-form">
        <el-form-item prop="subject" :label="t.subjectLabel">
          <el-input v-model="ticketForm.subject" :placeholder="t.subjectPlaceholder" maxlength="100" show-word-limit />
        </el-form-item>
        <el-form-item prop="category" :label="t.categoryLabel">
          <el-select v-model="ticketForm.category" :placeholder="t.categoryPlaceholder" class="category-select">
            <el-option :label="t.categories.network" value="network" />
            <el-option :label="t.categories.account" value="account" />
            <el-option :label="t.categories.device" value="device" />
            <el-option :label="t.categories.system" value="system" />
            <el-option :label="t.categories.other" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item prop="description" :label="t.descriptionLabel">
          <el-input
            v-model="ticketForm.description"
            type="textarea"
            :rows="4"
            :placeholder="t.descriptionPlaceholder"
            maxlength="1000"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="createDialogVisible = false">{{ t.cancel }}</el-button>
        <el-button type="primary" class="dialog-submit-button" @click="submitTicket">
          <el-icon><DocumentAdd /></el-icon>
          {{ t.confirmSubmit }}
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped>
:global(html) {
  min-width: 320px;
  background: #f1f0eb;
}

:global(body) {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
}

:global(#app) {
  width: 100%;
  min-height: 100vh;
}

.service-shell {
  --canvas: #f1f0eb;
  --paper: #fbfaf7;
  --ink: #20272d;
  --muted: #858983;
  --line: #e2e0d8;
  --sidebar: #17222d;
  --sidebar-muted: #a3adb2;
  --amber: #b28a50;
  display: grid;
  grid-template-columns: 248px minmax(0, 1fr);
  min-height: 100vh;
  color: var(--ink);
  background: var(--canvas);
  font-family: Inter, "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
  -webkit-font-smoothing: antialiased;
}

.sidebar {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100vh;
  padding: 34px 18px 22px;
  color: #f2f1ec;
  background: var(--sidebar);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.brand-lockup {
  padding: 0 14px 36px;
}

.brand-caption,
.nav-caption,
.section-eyebrow,
.system-overline {
  display: block;
  color: var(--amber);
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.15em;
  line-height: 1.4;
  text-transform: uppercase;
}

.brand-name {
  margin-top: 9px;
  color: #f5f3ed;
  font-size: 18px;
  font-weight: 550;
  letter-spacing: 0.02em;
}

.nav-caption {
  padding: 0 14px 12px;
  color: #78858d;
}

.side-nav {
  display: grid;
  gap: 5px;
}

.nav-item {
  position: relative;
  display: flex;
  align-items: center;
  gap: 13px;
  min-height: 46px;
  width: 100%;
  padding: 0 14px;
  color: var(--sidebar-muted);
  border: 1px solid transparent;
  border-radius: 3px;
  appearance: none;
  background: transparent;
  font: inherit;
  font-size: 15px;
  text-align: left;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}

.nav-item:hover:not(.nav-item--primary) {
  color: #f2f1ec;
  background: rgba(255, 255, 255, 0.06);
}

.nav-item:focus-visible {
  outline: 2px solid #d0ae77;
  outline-offset: 2px;
}

.nav-item--primary {
  min-height: 50px;
  margin: 7px 0 10px;
  color: #1e2830;
  background: #c7a66f;
  border-color: #d8bd91;
  font-weight: 650;
  box-shadow: 0 5px 16px rgba(0, 0, 0, 0.16);
}

.nav-item--primary:hover {
  color: #17222d;
  background: #d4b783;
}

.nav-item .el-icon {
  color: #929da2;
  font-size: 17px;
}

.nav-item--active {
  color: #f5f3ed;
  background: rgba(178, 138, 80, 0.12);
  border-color: rgba(178, 138, 80, 0.2);
}

.nav-item--active::before {
  position: absolute;
  top: 9px;
  bottom: 9px;
  left: -1px;
  width: 2px;
  background: #c59a5b;
  content: "";
}

.nav-item--active .el-icon {
  color: #d0ae77;
}

.nav-item--primary .el-icon {
  color: #3d3425;
}

.sidebar-status {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: auto;
  padding: 18px 14px 2px;
  color: #a0aaa9;
  border-top: 1px solid rgba(255, 255, 255, 0.09);
  font-size: 12px;
}

.status-dot {
  display: inline-block;
  flex: 0 0 auto;
  width: 7px;
  height: 7px;
  background: #879b7b;
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(135, 155, 123, 0.12);
}

.workspace {
  min-width: 0;
}

.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 78px;
  box-sizing: border-box;
  padding: 15px 42px;
  background: rgba(251, 250, 247, 0.94);
  border-bottom: 1px solid var(--line);
}

.system-overline {
  margin-bottom: 4px;
  color: #9a927f;
  font-size: 10px;
}

.system-heading h1 {
  margin: 0;
  color: #283139;
  font-size: 17px;
  font-weight: 620;
  letter-spacing: 0.01em;
}

.topbar-actions,
.account-block {
  display: flex;
  align-items: center;
}

.topbar-actions {
  gap: 25px;
}

.locale-switch {
  --el-segmented-bg-color: #efeee8;
  --el-segmented-item-selected-bg-color: #fbfaf7;
  --el-segmented-item-selected-color: #283139;
  --el-segmented-item-hover-bg-color: rgba(178, 138, 80, 0.1);
  --el-segmented-item-hover-color: #283139;
  border: 1px solid #e4e1d8;
  border-radius: 4px;
}

.account-block {
  gap: 10px;
  padding-left: 23px;
  border-left: 1px solid var(--line);
}

.account-avatar {
  color: #5c625e;
  background: #e8e4d9;
}

.account-copy {
  display: grid;
  gap: 2px;
}

.account-name {
  color: #323a3e;
  font-size: 14px;
  font-weight: 560;
}

.account-role {
  color: #8b8e88;
  font-size: 12px;
}

.page-content {
  width: min(100%, 1440px);
  box-sizing: border-box;
  margin: 0 auto;
  padding: 36px 42px 24px;
}

.page-intro {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 26px;
}

.breadcrumb-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  color: #9b9b93;
  font-size: 13px;
}

.breadcrumb-line .el-icon {
  font-size: 10px;
}

.breadcrumb-current {
  color: #5d645f;
}

.page-intro h2 {
  margin: 0;
  color: #20282d;
  font-size: 25px;
  font-weight: 590;
  letter-spacing: 0.01em;
  line-height: 1.3;
}

.page-description {
  margin: 7px 0 0;
  color: #777d79;
  font-size: 14px;
  line-height: 1.6;
}

.intro-meta {
  display: flex;
  align-items: center;
  gap: 17px;
  padding-bottom: 3px;
}

.sample-tag {
  color: #8b7656;
  background: rgba(178, 138, 80, 0.07);
  border-color: #d9c8a8;
  font-size: 11px;
  letter-spacing: 0.08em;
}

.system-health {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #737c72;
  font-size: 12px;
  white-space: nowrap;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 15px;
  margin-bottom: 18px;
}

.metric-card {
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--paper);
  transition: border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease, transform 160ms ease;
}

.metric-card :deep(.el-card__body) {
  padding: 21px 23px 20px;
}

.metric-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.metric-label {
  color: #686f6d;
  font-size: 14px;
}

.metric-icon,
.request-icon,
.response-icon {
  display: inline-grid;
  place-items: center;
  color: #a5885d;
  background: #f0ece2;
  border-radius: 3px;
}

.metric-icon {
  width: 30px;
  height: 30px;
  font-size: 15px;
}

.metric-card--slate .metric-icon {
  color: #65717a;
  background: #e9eceb;
}

.metric-card--sage .metric-icon {
  color: #73836e;
  background: #e9eee7;
}

.metric-value {
  margin-top: 13px;
  color: #20282d;
  font-size: 34px;
  font-weight: 570;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}

.metric-note {
  margin-top: 10px;
  color: #92958e;
  font-size: 12px;
}

.metric-card--amber {
  position: relative;
  border-color: #d4bd96;
  background: #fbf8f0;
  cursor: pointer;
}

.metric-card--amber::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 3px;
  background: #b28a50;
  content: "";
}

.metric-card--amber:hover,
.metric-card--amber:focus-visible {
  border-color: #b28a50;
  box-shadow: 0 5px 18px rgba(116, 89, 49, 0.1);
  outline: none;
  transform: translateY(-1px);
}

.metric-card--amber:focus-visible {
  outline: 2px solid #b28a50;
  outline-offset: 2px;
}

.metric-action {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 14px;
  color: #8d6b37;
  font-size: 13px;
  font-weight: 650;
}

.metric-action .el-icon {
  font-size: 13px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(235px, 26%);
  align-items: stretch;
  gap: 18px;
}

.recent-card,
.request-card {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 4px;
  background: var(--paper);
}

.recent-card :deep(.el-card__body) {
  padding: 20px 21px 14px;
}

.card-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 12px;
}

.section-eyebrow {
  color: #a28b67;
  font-size: 11px;
  letter-spacing: 0.14em;
}

.card-heading h3,
.request-card h3 {
  margin: 6px 0 0;
  color: #293137;
  font-size: 17px;
  font-weight: 590;
}

.view-all-button {
  color: #857250;
  font-size: 13px;
  font-weight: 600;
}

.view-all-button .el-icon {
  margin-left: 4px;
}

.ticket-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.ticket-table {
  width: 100%;
  min-width: 653px;
  color: #424a4d;
  --el-table-border-color: #eceae3;
  --el-table-header-bg-color: transparent;
  --el-table-row-hover-bg-color: #f7f5ef;
  --el-table-bg-color: transparent;
  --el-table-tr-bg-color: transparent;
  --el-table-header-text-color: #8b8e88;
  --el-table-text-color: #424a4d;
  --el-table-font-size: 13px;
}

.ticket-table :deep(.el-table__inner-wrapper::before) {
  height: 0;
}

.ticket-table :deep(.el-table__header-wrapper th.el-table__cell) {
  height: 37px;
  padding: 0;
  background: transparent;
  border-bottom: 1px solid #e8e6de;
  font-size: 12px;
  font-weight: 520;
}

.ticket-table :deep(.el-table__body tr) {
  height: 57px;
}

.ticket-table :deep(.el-table__body td.el-table__cell) {
  padding: 8px 0;
  border-bottom: 1px solid #eeece6;
}

.ticket-table :deep(.cell) {
  padding-right: 10px;
  padding-left: 10px;
  line-height: 1.45;
}

.ticket-table :deep(.el-table__header th:first-child .cell),
.ticket-table :deep(.el-table__body td:first-child .cell) {
  padding-left: 0;
}

.ticket-table :deep(.el-table__header th:last-child .cell),
.ticket-table :deep(.el-table__body td:last-child .cell) {
  padding-right: 0;
}

.ticket-table :deep(.el-table__body tr:last-child td) {
  border-bottom: 0;
}

.ticket-table :deep(.ticket-row--focus > td.el-table__cell) {
  background: #fbf6e9 !important;
}

.ticket-table :deep(.el-table__body tr:hover > td.el-table__cell) {
  background: #f7f5ef !important;
}

.ticket-table :deep(.el-table__body td:first-child .cell) {
  color: #78807d;
  font-family: "IBM Plex Mono", Consolas, monospace;
  font-size: 12px;
}

.ticket-subject {
  display: grid;
  gap: 4px;
  min-width: 0;
}

.subject-title {
  overflow: hidden;
  color: #30383c;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.subject-category {
  color: #9a9b94;
  font-size: 11px;
}

.priority-label {
  color: #7d807b;
  font-size: 12px;
}

.priority-label--high {
  color: #a87551;
}

.priority-label--low {
  color: #818d79;
}

.ticket-status-tag {
  border-radius: 2px;
  font-size: 11px;
}

.ticket-filter-note {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: -1px 0 10px;
  padding: 8px 10px;
  color: #876b3e;
  background: #f7f1e5;
  border-left: 2px solid #b28a50;
  font-size: 12px;
}

.ticket-status-tag--pending {
  color: #987744;
  background: #f6f0e5;
  border-color: #e7d8bb;
}

.ticket-status-tag--processing {
  color: #657883;
  background: #edf1f2;
  border-color: #d7e0e2;
}

.ticket-status-tag--resolved {
  color: #71816a;
  background: #edf1e9;
  border-color: #dce4d5;
}

.table-footer {
  display: flex;
  align-items: center;
  gap: 9px;
  padding-top: 13px;
  color: #a0a097;
  font-size: 11px;
}

.footer-line {
  width: 18px;
  height: 1px;
  background: #c6b28d;
}

.request-card :deep(.el-card__body) {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  box-sizing: border-box;
  padding: 21px 22px;
}

.request-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.request-icon {
  width: 34px;
  height: 34px;
  color: #9c7b4d;
  background: #f0ece2;
  font-size: 16px;
}

.request-card h3 {
  margin-top: 22px;
  font-size: 18px;
}

.request-description {
  margin: 10px 0 20px;
  color: #7f8581;
  font-size: 13px;
  line-height: 1.8;
}

.submit-button {
  align-self: stretch;
  min-height: 46px;
  padding: 0 17px;
  --el-button-bg-color: #b28a50;
  --el-button-border-color: #a77e43;
  --el-button-hover-bg-color: #9c753d;
  --el-button-hover-border-color: #926b37;
  --el-button-active-bg-color: #896532;
  --el-button-active-border-color: #805d2e;
  --el-button-text-color: #fffdf8;
  border-radius: 3px;
  font-size: 15px;
  font-weight: 650;
}

.submit-button .el-icon {
  margin-right: 4px;
}

.request-divider {
  height: 1px;
  margin: 26px 0 17px;
  background: #e9e7df;
}

.response-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.response-icon {
  flex: 0 0 auto;
  width: 26px;
  height: 26px;
  color: #7c8178;
  background: #efeee8;
  font-size: 13px;
}

.response-note > div {
  display: grid;
  gap: 4px;
}

.response-title {
  color: #555d5c;
  font-size: 13px;
  font-weight: 560;
}

.response-description {
  color: #90948e;
  font-size: 12px;
  line-height: 1.6;
}

.page-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 24px;
  color: #9a9c95;
  font-size: 11px;
  letter-spacing: 0.04em;
}

.footer-divider {
  width: 1px;
  height: 10px;
  background: #d3d0c7;
}

.dialog-eyebrow {
  margin: -4px 0 14px;
  color: #9a835d;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.13em;
}

.dialog-demo-notice {
  margin-bottom: 20px;
  --el-alert-bg-color: #f5f1e8;
  --el-alert-border-color: #e3d8c2;
  --el-alert-text-color: #70644f;
}

.ticket-form :deep(.el-form-item__label) {
  color: #41494b;
  font-size: 14px;
  font-weight: 600;
}

.ticket-form :deep(.el-input__wrapper),
.ticket-form :deep(.el-textarea__inner) {
  font-size: 14px;
}

.category-select {
  width: 100%;
}

.dialog-submit-button {
  --el-button-bg-color: #b28a50;
  --el-button-border-color: #a77e43;
  --el-button-hover-bg-color: #9c753d;
  --el-button-hover-border-color: #926b37;
  font-weight: 650;
}

@media (max-width: 1320px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 1180px) {
  .service-shell {
    grid-template-columns: 220px minmax(0, 1fr);
  }

  .topbar,
  .page-content {
    padding-right: 28px;
    padding-left: 28px;
  }
}

@media (max-width: 940px) {
  .service-shell {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
    height: auto;
    padding: 17px 22px 13px;
  }

  .brand-lockup {
    padding: 0 4px 14px;
  }

  .brand-name {
    margin-top: 4px;
    font-size: 16px;
  }

  .nav-caption,
  .sidebar-status {
    display: none;
  }

  .side-nav {
    display: flex;
    gap: 5px;
    overflow-x: auto;
  }

  .nav-item {
    flex: 0 0 auto;
    padding: 0 12px;
    min-height: 42px;
    width: auto;
    font-size: 13px;
  }

  .nav-item--primary {
    margin: 0;
  }

  .nav-item--active::before {
    top: auto;
    right: 10px;
    bottom: -1px;
    left: 10px;
    width: auto;
    height: 2px;
  }

  .topbar {
    min-height: 72px;
  }

  .request-card :deep(.el-card__body) {
    min-height: auto;
  }
}

@media (max-width: 640px) {
  .sidebar {
    padding: 14px 14px 10px;
  }

  .brand-lockup {
    padding-bottom: 12px;
  }

  .topbar {
    min-height: 65px;
    padding: 12px 16px;
  }

  .system-overline {
    font-size: 10px;
  }

  .system-heading h1 {
    font-size: 14px;
  }

  .topbar-actions {
    gap: 10px;
  }

  .account-block {
    padding-left: 10px;
  }

  .account-copy {
    display: none;
  }

  .page-content {
    padding: 25px 15px 20px;
  }

  .page-intro {
    align-items: flex-start;
    flex-direction: column;
    gap: 13px;
    margin-bottom: 18px;
  }

  .breadcrumb-line {
    margin-bottom: 9px;
  }

  .page-intro h2 {
    font-size: 22px;
  }

  .page-description {
    font-size: 13px;
  }

  .intro-meta {
    width: 100%;
    justify-content: space-between;
  }

  .metrics-grid {
    grid-template-columns: 1fr;
    gap: 10px;
    margin-bottom: 12px;
  }

  .metric-card :deep(.el-card__body) {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    padding: 15px 17px;
  }

  .metric-topline {
    display: contents;
  }

  .metric-label {
    grid-column: 1;
    grid-row: 1;
  }

  .metric-icon {
    grid-column: 2;
    grid-row: 1 / span 2;
  }

  .metric-value {
    grid-column: 1;
    grid-row: 2;
    margin-top: 6px;
    font-size: 27px;
  }

  .metric-note {
    grid-column: 1 / -1;
    margin-top: 7px;
  }

  .metric-action {
    grid-column: 2;
    grid-row: 4;
    justify-self: end;
    margin-top: 7px;
    font-size: 12px;
  }

  .recent-card :deep(.el-card__body) {
    padding: 16px 14px 12px;
  }

  .request-card :deep(.el-card__body) {
    padding: 18px;
  }

  .page-footer {
    margin-top: 18px;
    font-size: 10px;
  }
}
</style>
