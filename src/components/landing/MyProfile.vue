<template>
  <b-container fluid class="py-4 profile-page">
    <b-row class="justify-content-center">
      <b-col lg="12">

        <b-row>
          <!-- LEFT: personal card -->
          <b-col lg="4" class="mb-4">
            <b-card class="h-100 profile-card border-0">
              <div class="card-head d-flex align-items-center justify-content-between mb-3">
                <div class="section-kicker">Личный</div>
                <span class="mini-chip">
                  <b-icon icon="shield-check" class="mr-2"></b-icon>
                  Защищено
                </span>
              </div>

              <div class="d-flex flex-column align-items-center mb-3">
                <div class="profile-avatar mb-3 position-relative">
                  <div class="avatar-circle d-flex align-items-center justify-content-center">
                    <b-icon icon="person" scale="1.7"></b-icon>
                  </div>
                  <span class="badge badge-success shield-badge">
                    <b-icon icon="shield-check" scale="0.8"></b-icon>
                  </span>
                </div>

                <div class="user-name text-center">
                  {{ loginedUser && loginedUser.userName ? loginedUser.userName : 'Пользователь' }}
                </div>

                <div class="user-sub text-center mt-1">
                  Профиль • Настройки безопасности
                </div>
              </div>

              <div class="info-list">
                <div class="info-row">
                  <div class="info-k">Статус идентификации</div>
                  <div class="info-v">
                    <b-link href="javascript:void(0)" class="link-soft">
                      {{ identificationStatus }}
                    </b-link>
                  </div>
                </div>

                <div class="info-row">
                  <div class="info-k">Статус классификации</div>
                  <div class="info-v">
                    <span :class="['status-pill', classificationClass]">
                      {{ classificationStatus }}
                    </span>
                  </div>
                </div>
              </div>

              <div class="mt-3">
                <div class="hint">
                  <b-icon icon="info-circle" class="mr-2"></b-icon>
                  Данные профиля доступны только вам и системе.
                </div>
              </div>
            </b-card>
          </b-col>

          <!-- RIGHT: profile & security -->
          <b-col lg="8" class="mb-4">
            <b-card class="border-0 profile-main-card mb-3">
              <div class="d-flex justify-content-between align-items-start align-items-md-center mb-3 flex-wrap">
                <div>
                  <div class="main-title">Профиль и Безопасность</div>
                  <div class="main-sub">
                    Управляйте контактными данными и параметрами безопасности аккаунта.
                  </div>
                </div>

                <div class="right-badge mt-3 mt-md-0">
                  <b-icon icon="lock-fill" class="mr-2"></b-icon>
                  Рекомендуется обновлять пароль регулярно
                </div>
              </div>

              <b-row>
                <!-- Email -->
                <b-col md="6" class="mb-3">
                  <div class="sub-card p-3 h-100">
                    <div class="sub-head">
                      <div class="sub-kicker">Эл. почта</div>
                      <b-button
                        size="sm"
                        variant="outline-light"
                        class="mini-btn"
                        @click="copyToClipboard(getUserEmail())"
                        :disabled="!getUserEmail()"
                      >
                        <b-icon icon="clipboard" class="mr-1"></b-icon>
                        Копировать
                      </b-button>
                    </div>

                    <div class="sub-value mono mt-2">
                      {{ getUserEmail() || '—' }}
                    </div>

                    <div class="sub-hint mt-2">
                      Используется для входа и уведомлений.
                    </div>
                  </div>
                </b-col>

                <!-- Password -->
                <b-col md="6" class="mb-3">
                  <div class="sub-card p-3 h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div class="sub-kicker">Пароль</div>
                      <div class="sub-value mt-2">
                        ••••••••••
                      </div>
                      <div class="sub-hint mt-2">
                        Для защиты аккаунта используйте сложный пароль.
                      </div>
                    </div>
                    <div class="text-right mt-3">
                      <b-button size="sm" variant="primary" class="cta-btn px-3">
                        ИЗМЕНИТЬ
                      </b-button>
                    </div>
                  </div>
                </b-col>
              </b-row>

              <!-- Optional: Security tip block -->
              <div class="tip-card p-3 mt-1">
                <div class="d-flex align-items-start">
                  <div class="tip-ico mr-3">
                    <b-icon icon="shield-lock" scale="1.2"></b-icon>
                  </div>
                  <div>
                    <div class="tip-title">Совет по безопасности</div>
                    <div class="tip-text">
                      Не передавайте код подтверждения и данные входа третьим лицам.
                    </div>
                  </div>
                </div>
              </div>

            </b-card>
          </b-col>
        </b-row>

      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'ProfilePage',
  data() {
    return {
      identificationStatus: 'Старт',
      classificationStatus: 'Не назначен',
      lastLogin: 'Сегодня, 12:34'
    }
  },
  computed: {
    ...mapState(['loginedUser']),
    classificationClass() {
      return this.classificationStatus === 'Не назначен' ? 'pill-muted' : 'pill-good'
    }
  },
  methods: {
    getUserEmail() {
      return this.loginedUser && this.loginedUser.userName ? String(this.loginedUser.userName) : ''
    },
    copyToClipboard(text) {
      var value = text ? String(text) : ''
      if (!value) {
        this.toast('Нечего копировать.', 'Внимание', 'warning')
        return
      }

      if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          () => this.toast('Скопировано в буфер обмена.', 'Готово', 'success'),
          () => this.fallbackCopy(value)
        )
        return
      }
      this.fallbackCopy(value)
    },
    fallbackCopy(value) {
      try {
        var el = document.createElement('textarea')
        el.value = value
        el.setAttribute('readonly', '')
        el.style.position = 'absolute'
        el.style.left = '-9999px'
        document.body.appendChild(el)
        el.select()
        document.execCommand('copy')
        document.body.removeChild(el)
        this.toast('Скопировано в буфер обмена.', 'Готово', 'success')
      } catch (e) {
        this.toast('Не удалось скопировать. Скопируйте вручную.', 'Ошибка', 'danger')
      }
    },
    toast(message, title, variant) {
      if (this.$bvToast) {
        this.$bvToast.toast(message, {
          title: title || 'Сообщение',
          variant: variant || 'info',
          solid: true,
          toaster: 'b-toaster-top-center',
          autoHideDelay: 2600
        })
      }
    }
  }
}
</script>

<style scoped>
/* ===== Dark page background ===== */
.profile-page {
  min-height: 100vh;
  
}

/* ===== Cards (no white) ===== */
.profile-card,
.profile-main-card {
  border-radius: 18px;
  background: linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03));
  border: 1px solid rgba(255,255,255,0.08);
  box-shadow: 0 18px 60px rgba(0,0,0,0.35);
}

/* Header mini elements */
.section-kicker{
  color: rgba(229,231,235,0.75);
  font-weight: 900;
  font-size: 12px;
  letter-spacing: .35px;
  text-transform: uppercase;
}
.mini-chip{
  display: inline-flex;
  align-items: center;
  padding: 8px 10px;
  border-radius: 999px;
  background: rgba(34,197,94,0.10);
  border: 1px solid rgba(34,197,94,0.20);
  color: #d1fae5;
  font-weight: 900;
  font-size: 12px;
}

/* Avatar */
.profile-avatar .avatar-circle {
  width: 86px;
  height: 86px;
  border-radius: 50%;
  background: rgba(99,102,241,0.12);
  border: 1px solid rgba(99,102,241,0.22);
  color: #c7d2fe;
  box-shadow: 0 14px 30px rgba(99,102,241,0.18);
}

.shield-badge {
  position: absolute;
  bottom: 4px;
  right: 6px;
  border-radius: 999px;
  padding: 5px 7px;
}

/* User text */
.user-name{
  color: #f3f4f6;
  font-weight: 900;
  font-size: 16px;
}
.user-sub{
  color: rgba(229,231,235,0.70);
  font-size: 12px;
  font-weight: 700;
}

/* Info list (custom, not white list-group) */
.info-list{
  margin-top: 10px;
  border-radius: 16px;
  overflow: hidden;
  background: rgba(0,0,0,0.18);
  border: 1px solid rgba(255,255,255,0.08);
}
.info-row{
  display:flex;
  align-items:center;
  justify-content:space-between;
  padding: 12px 14px;
  border-top: 1px solid rgba(255,255,255,0.06);
}
.info-row:first-child{ border-top: 0; }
.info-k{
  color: rgba(229,231,235,0.70);
  font-weight: 900;
  font-size: 12px;
}
.info-v{
  color: #f3f4f6;
  font-weight: 900;
  font-size: 12px;
}
.link-soft{
  color: #93c5fd !important;
  font-weight: 900;
  text-decoration: none !important;
}
.link-soft:hover{ color: #bfdbfe !important; }

/* Status pill */
.status-pill{
  padding: 6px 10px;
  border-radius: 999px;
  font-weight: 900;
  font-size: 12px;
  border: 1px solid rgba(255,255,255,0.10);
  background: rgba(255,255,255,0.03);
}
.pill-muted{
  color: rgba(229,231,235,0.75);
}
.pill-good{
  color: #d1fae5;
  background: rgba(34,197,94,0.10);
  border-color: rgba(34,197,94,0.22);
}

/* Right header */
.main-title{
  color: #f3f4f6;
  font-weight: 950;
  font-size: 18px;
}
.main-sub{
  color: rgba(229,231,235,0.70);
  font-size: 12px;
  font-weight: 700;
  margin-top: 4px;
}
.right-badge{
  display:inline-flex;
  align-items:center;
  padding: 8px 10px;
  border-radius: 14px;
  background: rgba(251,191,36,0.10);
  border: 1px solid rgba(251,191,36,0.20);
  color: #fde68a;
  font-weight: 900;
  font-size: 12px;
}

/* Sub-cards (dark) */
.sub-card{
  border-radius: 16px;
  background: rgba(0,0,0,0.18);
  border: 1px solid rgba(255,255,255,0.08);
}
.sub-head{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap: 10px;
}
.sub-kicker{
  color: rgba(229,231,235,0.70);
  font-weight: 900;
  font-size: 12px;
  letter-spacing: .2px;
  text-transform: uppercase;
}
.sub-value{
  color: #f3f4f6;
  font-weight: 900;
  font-size: 14px;
}
.sub-hint{
  color: rgba(229,231,235,0.68);
  font-size: 12px;
  font-weight: 700;
}
.mono{
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

/* Buttons */
.mini-btn{
  border-radius: 14px !important;
  font-weight: 900 !important;
  border: 1px solid rgba(255,255,255,0.16) !important;
  background: rgba(255,255,255,0.03) !important;
  color: #e5e7eb !important;
}
.mini-btn:hover{
  background: rgba(255,255,255,0.06) !important;
  transform: translateY(-1px);
}
.cta-btn{
  border-radius: 14px !important;
  font-weight: 950 !important;
  box-shadow: 0 18px 40px rgba(99,102,241,0.18);
}

/* Tip card */
.tip-card{
  border-radius: 16px;
  background: rgba(99,102,241,0.10);
  border: 1px solid rgba(99,102,241,0.20);
}
.tip-ico{
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display:flex;
  align-items:center;
  justify-content:center;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.08);
  color: #c7d2fe;
}
.tip-title{
  color: #f3f4f6;
  font-weight: 950;
  font-size: 13px;
}
.tip-text{
  color: rgba(229,231,235,0.72);
  font-size: 12px;
  font-weight: 700;
  margin-top: 4px;
}

/* Hint */
.hint{
  color: rgba(229,231,235,0.70);
  font-size: 12px;
  font-weight: 700;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  padding: 10px 12px;
  border-radius: 14px;
}
</style>
