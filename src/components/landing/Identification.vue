<template>
  <b-container class="py-4">
    <b-row class="justify-content-center">
      <b-col lg="8">
        <!-- ===== STATUS CARD ===== -->
        <div class="status-card">
          <!-- NOT IDENTIFIED -->
          <div v-if="status === 'NOTIDENTIFIED'" class="status-block info">
            <h4>Требуется идентификация</h4>
            <p>Для продолжения работы необходимо пройти идентификацию личности.</p>
            <b-button
              variant="primary"
              pill
              class="mt-3"
              @click="$router.push(`/identification/${operationType}`)"
            >
              Пройти идентификацию
            </b-button>
          </div>

          <!-- PENDING -->
          <div v-else-if="status === 'PENDING'" class="status-block pending">
            <h4>Онбординг на проверке</h4>
            <p class="mb-2">Если вы ещё не начали онбординг — нажмите кнопку ниже.</p>

            <div class="pending-actions">
              <b-button
                variant="warning"
                pill
                class="start-btn"
                :disabled="creatingKyc"
                @click="startOnboarding(false)"
              >
                <b-icon icon="shield-check" class="mr-2" />
                {{ creatingKyc ? 'Создаём сессию…' : 'Начать онбординг' }}
              </b-button>

              <div v-if="creatingKyc" class="mt-3">
                <b-spinner small />
                <span class="ml-2 text-muted-soft">Подготовка формы AMLBot…</span>
              </div>

              <div v-if="kycError" class="error-box mt-3">
                <b-icon icon="exclamation-triangle" class="mr-2" />
                {{ kycError }}
              </div>

              <!-- ====== IFRAME / FALLBACK ====== -->
              <div v-if="kycFormUrl" class="iframe-shell mt-4">
                <div class="iframe-header">
                  <div class="iframe-title">
                    <b-icon icon="person-check" class="mr-2" />
                    Идентификация AMLBot
                  </div>

                  <div class="iframe-meta">
                    <span v-if="kycVerificationId" class="meta-pill">
                      ID: {{ kycVerificationId }}
                    </span>

                    <b-button size="sm" variant="outline-light" class="ml-2" @click="openInNewTab">
                      <b-icon icon="box-arrow-up-right" class="mr-1" />
                      Открыть
                    </b-button>

                    <b-button size="sm" variant="outline-light" class="ml-2" @click="copyText(kycFormUrl)">
                      <b-icon icon="clipboard" class="mr-1" />
                      Копировать
                    </b-button>

                    <b-button
                      size="sm"
                      variant="outline-light"
                      class="ml-2"
                      :disabled="creatingKyc"
                      @click="startOnboarding(true)"
                    >
                      <b-icon icon="arrow-repeat" class="mr-1" />
                      Новая ссылка
                    </b-button>
                  </div>
                </div>

                <!-- WebGL fallback -->
                <div v-if="iframeProblem" class="iframe-problem">
                  <div class="problem-title">
                    <b-icon icon="gpu-card" class="mr-2" />
                    Не удалось открыть камеру внутри встроенного окна
                  </div>

                  <div class="problem-text">
                    Иногда браузер блокирует WebGL/ускорение для видео в iFrame.
                    Решение: откройте онбординг в новой вкладке.
                  </div>

                  <div class="problem-actions">
                    <b-button variant="light" pill @click="openInNewTab">
                      <b-icon icon="box-arrow-up-right" class="mr-2" />
                      Открыть в новой вкладке
                    </b-button>

                    <b-button variant="outline-light" pill class="ml-2" @click="showHelp = !showHelp">
                      <b-icon icon="question-circle" class="mr-2" />
                      {{ showHelp ? 'Скрыть подсказку' : 'Показать подсказку' }}
                    </b-button>
                  </div>

                  <div v-if="showHelp" class="help-list">
                    <ul class="mb-0">
                      <li>Включите <b>аппаратное ускорение</b> в браузере и перезапустите.</li>
                      <li>Откройте ссылку в Chrome/Edge (последняя версия).</li>
                      <li>Отключите AdBlock/Privacy расширения на время онбординга.</li>
                      <li>Если вы в RDP/VM — попробуйте на обычном ПК/ноутбуке.</li>
                    </ul>
                  </div>
                </div>

                <!-- Iframe itself -->
                <div v-else class="iframe-wrap">
                  <div class="iframe-top-hint">
                    <span class="hint-pill">
                      Если появилось сообщение про WebGL/камеру —
                      <a href="javascript:void(0)" @click="iframeProblem = true">нажмите сюда</a>
                    </span>
                  </div>

                  <iframe
                    :src="kycFormUrl"
                    title="AMLBot KYC"
                    allow="camera; microphone; autoplay; fullscreen; clipboard-read; clipboard-write"
                    allowfullscreen
                    referrerpolicy="no-referrer"
                  ></iframe>
                </div>

                <div class="iframe-footer">
                  <b-icon icon="info-circle" class="mr-2" />
                  Ссылка одноразовая. Если закрыли страницу — нажмите «Новая ссылка».
                </div>
              </div>

              <!-- ===== Polling status ===== -->
              <div v-if="kycVerificationId" class="mt-3 w-100" style="max-width: 980px;">
                <div v-if="polling && !kycCompleted" class="polling-pill">
                  <b-spinner small />
                  <span class="ml-2">
                    Проверяем результат KYC… (каждые {{ Math.round(pollIntervalMs/1000) }} сек)
                  </span>
                </div>

                <div v-if="pollError" class="error-box mt-2">
                  <b-icon icon="exclamation-triangle" class="mr-2" />
                  {{ pollError }}
                </div>
              </div>

              <!-- ===== Completed result ===== -->
              <div
                v-if="kycCompleted && kycResult"
                ref="kycResultBlock"
                class="mt-4 w-100"
                style="max-width: 980px;"
              >
                <div v-if="kycPassed" class="status-block approved">
                  <h4>Идентификация пройдена ✅</h4>
                  <p class="mb-0">Проверка завершена. Вы можете продолжать работу.</p>

                  <b-button variant="success" pill class="mt-3" @click="onKycSuccessContinue">
                    Продолжить
                  </b-button>
                </div>

                <div v-else class="status-block rejected">
                  <h4>Идентификация не пройдена ❌</h4>
                  <p class="mb-0">Проверка завершена, но есть замечания. Посмотрите детали ниже.</p>

                  <b-button variant="warning" pill class="mt-3" @click="restartKyc">
                    Пройти KYC заново
                  </b-button>
                </div>

                <div class="details-box mt-3" v-if="kycResult.verifications">
                  <h5>Детали проверок</h5>

                  <div class="detail-item" v-for="(v, key) in kycResult.verifications" :key="key">
                    <div class="detail-head">
                      <span class="detail-key">{{ formatKey(key) }}</span>
                      <span class="detail-badge" :class="{ ok: v.verified, fail: !v.verified }">
                        {{ v.verified ? '✅ OK' : '❌ FAIL' }}
                      </span>
                    </div>

                    <div class="detail-body">
                      <div v-if="v.comment"><b>Комментарий:</b> {{ v.comment }}</div>

                      <div v-if="v.decline_reasons && v.decline_reasons.length">
                        <b>Причины:</b> {{ v.decline_reasons.join(', ') }}
                      </div>

                      <div
                        v-if="(!v.comment) && (!v.decline_reasons || !v.decline_reasons.length)"
                        class="text-muted-soft"
                      >
                        Замечаний нет.
                      </div>
                    </div>
                  </div>
                </div>

                <div class="mt-3 text-muted-soft" v-if="kycResult.applicant_id">
                  Applicant ID: <b>{{ kycResult.applicant_id }}</b>
                </div>

                <div class="mt-1 text-muted-soft" v-if="kycResult.verification_id">
                  Verification ID: <b>{{ kycResult.verification_id }}</b>
                </div>
              </div>
            </div>
          </div>

          <!-- APPROVED -->
          <div v-else-if="status === 'APPROVED'" class="status-block approved">
            <h4>Онбординг подтверждён</h4>
            <p>Перенаправление…</p>
            <b-button variant="success" pill class="mt-2" @click="onKycSuccessContinue">
              Перейти
            </b-button>
          </div>

          <!-- REJECTED -->
          <div v-else-if="status === 'REJECTED'" class="status-block rejected">
            <h4>Онбординг отклонён</h4>
            <p>Ознакомьтесь с комментариями администратора и отправьте исправления.</p>
          </div>
        </div>

        <!-- ===== ADMIN COMMENTS ===== -->
        <div v-if="status === 'REJECTED' && hasComments" class="comments-box">
          <h5>Комментарии администратора</h5>

          <div v-for="c in loadedUserData.actionComments" :key="c.commentId" class="comment-item">
            <div class="comment-header">
              <span>{{ c.commentedBy || 'Администратор' }}</span>
              <span>{{ c.commentedUserRole }}</span>
              <span>{{ formatDate(c.createdDate) }}</span>
            </div>

            <div class="comment-body">
              {{ c.actionComment }}
            </div>
          </div>
        </div>

        <!-- ===== USER REPLY ===== -->
        <div v-if="status === 'REJECTED'" class="reply-box">
          <h5>Ответить на комментарии</h5>

          <b-form-textarea
            v-model="replyText"
            rows="4"
            placeholder="Введите ваш комментарий…"
            class="mb-3"
          />

          <b-form-file
            v-model="replyFile"
            browse-text="Выбрать файл"
            placeholder="Файл не выбран"
            class="mb-3"
          />

          <b-button variant="success" pill :disabled="!replyText" @click="sendReply">
            Отправить ответ
          </b-button>
        </div>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import axios from 'axios'
import { apiDomain, getHeader } from '@/config/config'
import { mapState } from 'vuex'

export default {
  name: 'KycStatusCard',

  data() {
    return {
      operationType: 'BUY',

      loadedUserData: {},
      replyText: '',
      replyFile: null,

      creatingKyc: false,
      kycFormUrl: '',
      kycVerificationId: '',
      kycError: '',

      iframeProblem: false,
      showHelp: false,

      pollTimer: null,
      polling: false,
      pollError: '',
      pollIntervalMs: 5000,
      pollStartedAt: null,
      pollMaxMinutes: 20,

      kycResult: null,
      kycCompleted: false,
      kycPassed: null
    }
  },

  computed: {
    ...mapState(['loginedUser']),

    status() {
      return this.loadedUserData.onboardingStatus || 'NOTIDENTIFIED'
    },

    hasComments() {
      return (
        this.loadedUserData.actionComments &&
        this.loadedUserData.actionComments.length > 0
      )
    }
  },

  watch: {
    '$route.params.type'(newVal) {
      this.setOperationTypeFromRoute(newVal)
      // optional: reset UI if type changes
      // this.resetKycUi()
    }
  },

  methods: {
    setOperationTypeFromRoute(type) {
      const up = String(type || 'BUY').toUpperCase()
      this.operationType = up === 'SELL' ? 'SELL' : 'BUY'
    },

    resetKycUi() {
      this.iframeProblem = false
      this.showHelp = false

      this.stopPollingKyc()

      this.creatingKyc = false
      this.kycFormUrl = ''
      this.kycVerificationId = ''
      this.kycError = ''

      this.polling = false
      this.pollError = ''
      this.pollStartedAt = null

      this.kycResult = null
      this.kycCompleted = false
      this.kycPassed = null
    },

    scrollToKycResult() {
      this.$nextTick(() => {
        const el = this.$refs.kycResultBlock
        if (el && el.scrollIntoView) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
    },

    // ✅ NEW: load last KYC result on page open
    fetchLastKycResult() {
      return axios
        .get(`${apiDomain}/exchange/kyclastresult`, { headers: getHeader() })
        .then(res => {
          const d = res.data || {}
          // If API returned empty object -> ignore
          if (!d || Object.keys(d).length === 0) return

          this.kycResult = d

          // try to get verification id from response (your JSON shows verification_id)
          const vid =
            d.verification_id ||
            d.verificationId ||
            this.kycVerificationId ||
            ''

          if (vid) this.kycVerificationId = vid

          const st = String(d.status || '').toLowerCase()
          if (st === 'completed') {
            this.kycCompleted = true
            this.kycPassed = !!d.verified
            this.stopPollingKyc()
            this.scrollToKycResult()
          } else if (st) {
            // if status exists but not completed -> keep polling
            this.startPollingKyc()
          }
        })
        .catch(() => {
          // IMPORTANT: no error UI; user can start onboarding normally
        })
    },

    fetchUserDetails() {
      return axios
        .get(`${apiDomain}/exchange/userdetails/${this.loginedUser.id}`, {
          headers: getHeader()
        })
        .then(res => {
          this.loadedUserData = res.data
          if (this.loadedUserData.onboardingStatus === 'APPROVED') {
            this.$router.replace(`/buy/${this.operationType}`)
          }
        })
        .catch(err => console.error(err))
    },

    startOnboarding(refresh = false) {
      if (this.creatingKyc) return
      this.kycError = ''

      if (refresh) this.resetKycUi()
      if (!refresh && this.kycFormUrl) return

      this.creatingKyc = true

      axios
        .post(
          `${apiDomain}/exchange/kyc/create`,
          { userId: this.loginedUser.id },
          { headers: getHeader() }
        )
        .then(res => {
          const d = res.data || {}

          const url =
            d.form_url ||
            d.formUrl ||
            d.url ||
            d.kyc_url ||
            d.kycUrl ||
            ''

          const vid =
            d.verificationID ||
            d.verification_id ||
            d.verificationId ||
            ''

          if (!url || !vid) {
            this.kycError =
              'Ссылка или verificationID не получены. Ожидаем поля form_url и verificationID.'
            return
          }

          this.kycFormUrl = url
          this.kycVerificationId = vid

          this.startPollingKyc()
        })
        .catch(err => {
          const msg =
            (err.response &&
              err.response.data &&
              (err.response.data.message || err.response.data.error)) ||
            err.message ||
            'Ошибка создания KYC-сессии'
          this.kycError = msg
        })
        .finally(() => {
          this.creatingKyc = false
        })
    },

    startPollingKyc() {
      if (!this.kycVerificationId) return

      if (this.pollTimer) clearInterval(this.pollTimer)

      this.polling = true
      this.pollError = ''
      this.pollStartedAt = Date.now()

      this.fetchKycStatus()

      this.pollTimer = setInterval(() => {
        const elapsedMin = (Date.now() - this.pollStartedAt) / 60000
        if (elapsedMin > this.pollMaxMinutes) {
          this.pollError =
            `Проверка занимает дольше обычного. Попробуйте позже (таймаут ${this.pollMaxMinutes} мин).`
          this.stopPollingKyc()
          return
        }
        this.fetchKycStatus()
      }, this.pollIntervalMs)
    },

    stopPollingKyc() {
      this.polling = false
      if (this.pollTimer) {
        clearInterval(this.pollTimer)
        this.pollTimer = null
      }
    },

    fetchKycStatus() {
      if (!this.kycVerificationId) return

      axios
        .get(`${apiDomain}/exchange/kyc/status/${this.kycVerificationId}`, {
          headers: getHeader()
        })
        .then(res => {
          const d = res.data || {}
          this.kycResult = d

          const st = String(d.status || '').toLowerCase()
          if (st === 'completed') {
            this.kycCompleted = true
            this.kycPassed = !!d.verified
            this.stopPollingKyc()
            this.scrollToKycResult()
            window.location.reload();
          }
        })
        .catch(err => {
          this.pollError =
            (err.response &&
              err.response.data &&
              (err.response.data.message || err.response.data.error)) ||
            err.message ||
            'Ошибка проверки статуса KYC'
        })
    },

    restartKyc() {
      this.startOnboarding(true)
    },

    onKycSuccessContinue() {
      this.$router.replace(`/buy/${this.operationType}`)
    },

    openInNewTab() {
      if (!this.kycFormUrl) return
      window.open(this.kycFormUrl, '_blank', 'noopener,noreferrer')
    },

    copyText(text) {
      if (!text) return
      navigator.clipboard
        .writeText(text)
        .then(() => {
          this.$bvToast.toast('Ссылка скопирована в буфер обмена.', {
            title: 'Готово',
            variant: 'success',
            solid: true,
            toaster: 'b-toaster-top-center'
          })
        })
        .catch(() => {
          this.$bvToast.toast('Не удалось скопировать. Скопируйте вручную.', {
            title: 'Ошибка',
            variant: 'danger',
            solid: true,
            toaster: 'b-toaster-top-center'
          })
        })
    },

    formatKey(key) {
      const map = {
        profile: 'Профиль',
        document: 'Документ',
        address: 'Адрес',
        database_screening: 'Проверка по базам'
      }
      return map[key] || String(key || '').replace(/_/g, ' ')
    },

    formatDate(dateStr) {
      if (!dateStr) return ''
      return new Date(dateStr).toLocaleString('ru-RU')
    },

    sendReply() {
      this.$bvToast.toast('Ваш ответ отправлен и будет рассмотрен.', {
        title: 'Отправлено',
        variant: 'success',
        solid: true,
        toaster: 'b-toaster-top-center'
      })
      this.replyText = ''
      this.replyFile = null
    }
  },

  async created() {
    this.setOperationTypeFromRoute(this.$route.params.type)

    // 1) load user details
    await this.fetchUserDetails()

    // 2) then try to load last KYC result (no error if missing)
    await this.fetchLastKycResult()
  },

  beforeDestroy() {
    this.stopPollingKyc()
  }
}
</script>
<style scoped>
.status-card {
  border-radius: 20px;
  padding: 24px;
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.92), rgba(15, 23, 42, 0.95));
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(14px);
}

.status-block {
  text-align: center;
  border-radius: 16px;
  padding: 22px;
}

.status-block h4 {
  font-weight: 900;
  color: #f8fafc;
}

.status-block p {
  color: rgba(226, 232, 240, 0.85);
}

.info {
  background: linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(79, 70, 229, 0.18));
}

.pending {
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.16), rgba(245, 158, 11, 0.18));
}

.approved {
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.18), rgba(22, 163, 74, 0.22));
}

.rejected {
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.18), rgba(220, 38, 38, 0.22));
}

.pending-actions {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.start-btn {
  font-weight: 900;
  padding: 10px 18px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
}

.text-muted-soft {
  color: rgba(226, 232, 240, 0.75);
}

.error-box {
  width: 100%;
  max-width: 780px;
  padding: 12px 14px;
  border-radius: 14px;
  color: rgba(254, 226, 226, 0.95);
  background: linear-gradient(135deg, rgba(239, 68, 68, 0.18), rgba(185, 28, 28, 0.22));
  border: 1px solid rgba(248, 113, 113, 0.25);
  text-align: left;
}

.iframe-shell {
  width: 100%;
  max-width: 980px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: linear-gradient(135deg, rgba(2, 6, 23, 0.65), rgba(15, 23, 42, 0.55));
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.35);
}

.iframe-header {
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.iframe-title {
  font-weight: 900;
  color: #f8fafc;
  display: flex;
  align-items: center;
}

.iframe-meta {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
}

.meta-pill {
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 900;
  color: rgba(226, 232, 240, 0.95);
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.10);
}

.iframe-wrap {
  width: 100%;
  height: 720px;
  background: rgba(0, 0, 0, 0.15);
  position: relative;
}

.iframe-top-hint {
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  z-index: 2;
  display: flex;
  justify-content: flex-start;
  pointer-events: none;
}

.hint-pill {
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 800;
  color: rgba(226, 232, 240, 0.92);
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(8px);
}

.hint-pill a {
  color: #fff;
  text-decoration: underline;
}

.iframe-wrap iframe {
  width: 100%;
  height: 100%;
  border: 0;
}

.iframe-footer {
  padding: 10px 14px;
  font-size: 12px;
  font-weight: 700;
  color: rgba(203, 213, 225, 0.9);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.iframe-problem {
  padding: 18px 16px;
  text-align: left;
}

.problem-title {
  display: flex;
  align-items: center;
  font-weight: 900;
  color: #f8fafc;
  margin-bottom: 8px;
}

.problem-text {
  color: rgba(226, 232, 240, 0.85);
  font-weight: 700;
}

.problem-actions {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.help-list {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.10);
  color: rgba(226, 232, 240, 0.9);
  font-size: 13px;
  font-weight: 700;
}

.polling-pill {
  width: 100%;
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.10);
  color: rgba(226, 232, 240, 0.9);
  font-weight: 800;
  display: flex;
  align-items: center;
}

.details-box {
  border-radius: 18px;
  padding: 18px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.10);
}

.details-box h5 {
  color: #f8fafc;
  font-weight: 900;
  margin-bottom: 12px;
}

.detail-item {
  border-radius: 14px;
  padding: 12px 14px;
  background: rgba(0, 0, 0, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 10px;
}

.detail-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.detail-key {
  font-weight: 900;
  color: rgba(248, 250, 252, 0.95);
}

.detail-badge {
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 900;
  border: 1px solid rgba(255, 255, 255, 0.10);
}

.detail-badge.ok {
  background: rgba(34, 197, 94, 0.18);
  color: rgba(220, 252, 231, 0.95);
}

.detail-badge.fail {
  background: rgba(239, 68, 68, 0.18);
  color: rgba(254, 226, 226, 0.95);
}

.comments-box {
  margin-top: 18px;
  border-radius: 20px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.88), rgba(15, 23, 42, 0.92));
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.comments-box h5 {
  color: #f8fafc;
  font-weight: 900;
}

.comment-item {
  border-left: 4px solid #6366f1;
  padding: 10px 14px;
  margin-bottom: 14px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.04);
}

.comment-header {
  font-size: 12px;
  font-weight: 800;
  color: rgba(203, 213, 225, 0.9);
  display: flex;
  gap: 12px;
}

.comment-body {
  margin-top: 6px;
  font-size: 14px;
  color: rgba(241, 245, 249, 0.9);
}

.reply-box {
  margin-top: 18px;
  border-radius: 20px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.88), rgba(15, 23, 42, 0.92));
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.reply-box h5 {
  color: #f8fafc;
  font-weight: 900;
}

.reply-box textarea,
.reply-box input {
  background: rgba(255, 255, 255, 0.06) !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: #f8fafc !important;
}

.reply-box textarea::placeholder {
  color: rgba(203, 213, 225, 0.7);
}
</style>
