<template>
  <div class="w-100 login-right pt-5">
    <div class="reg-form">
      <!-- Glass Card -->
      <div class="auth-card">
        <div class="brand">
          <div class="brand-dot"></div>
          <div class="brand-title">Создание аккаунта</div>
        </div>

        <!-- Step indicator -->
        <div class="steps">
          <div class="step" :class="{ active: step === 1, done: step > 1 }">
            <div class="step-badge">1</div>
            <div class="step-text">Данные</div>
          </div>
          <div class="step-line" :class="{ active: step > 1 }"></div>
          <div class="step" :class="{ active: step === 2 }">
            <div class="step-badge">2</div>
            <div class="step-text">Подтверждение</div>
          </div>
        </div>

        <!-- Alerts -->
        <transition name="fade">
          <div v-if="uiError" class="alert-box alert-error">
            <span class="alert-dot"></span>
            <span>{{ uiError }}</span>
          </div>
        </transition>

        <transition name="fade">
          <div v-if="uiSuccess" class="alert-box alert-success">
            <span class="alert-dot"></span>
            <span>{{ uiSuccess }}</span>
          </div>
        </transition>

        <!-- STEP 1: Registration -->
        <transition name="slide-fade" mode="out-in">
          <div v-if="step === 1" key="step1">
            <b-form @submit.prevent="handleRegister">
              <b-form-row>
                <b-col lg="12">
                  <label for="email" class="reg-label">{{ $t('regForm.email') }}</label>
                  <input
                    type="email"
                    id="email"
                    class="reg-input w-100 p-2"
                    required
                    v-model.trim="login.username"
                    :disabled="loading.register || loading.verify"
                    placeholder="you@example.com"
                    autocomplete="email"
                  />
                </b-col>
              </b-form-row>

              <b-form-row class="mt-3">
                <b-col lg="12">
                  <label for="password" class="reg-label">{{ $t('regForm.password') }}</label>
                  <input
                    type="password"
                    id="password"
                    class="reg-input w-100 p-2"
                    required
                    v-model="login.password"
                    :disabled="loading.register || loading.verify"
                    placeholder="••••••••"
                    autocomplete="new-password"
                  />
                </b-col>
              </b-form-row>

              <b-form-row class="mt-3">
                <b-col lg="12">
                  <label for="passwordRe" class="reg-label">{{ $t('regForm.passwordRe') }}</label>
                  <input
                    type="password"
                    id="passwordRe"
                    class="reg-input w-100 p-2"
                    required
                    v-model="login.passwordRe"
                    :disabled="loading.register || loading.verify"
                    placeholder="••••••••"
                    autocomplete="new-password"
                  />
                </b-col>
              </b-form-row>

              <b-form-row class="mt-4">
                <b-col lg="12">
                  <button
                    type="submit"
                    class="submit-btn w-100 py-2"
                    :disabled="loading.register || loading.verify"
                  >
                    <span v-if="loading.register" class="spinner"></span>
                    <span class="submit-btn-text">
                      {{ loading.register ? "Создаём аккаунт..." : "Создать аккаунт" }}
                    </span>
                  </button>

                  <div class="terms-text mt-4 text-center">
                    <span class="text-light">Регистрируясь вы соглашаетесь с&nbsp;</span>
                    <a href="/#/policy" class="terms-link">Политикой конфиденциальности</a>
                    <span>&nbsp;и&nbsp;</span>
                    <a href="/#/policy" class="terms-link">Условиями пользования</a>
                  </div>
                </b-col>
              </b-form-row>
            </b-form>
          </div>

          <!-- STEP 2: OTP Verification -->
          <div v-else key="step2">
            <div class="otp-head">
              <div class="otp-title">Введите код</div>
              <div class="otp-subtitle">
                Мы отправили код подтверждения на
                <span class="otp-email">{{ login.username }}</span>
              </div>
            </div>

            <div class="otp-box">
              <label class="reg-label" for="otp">Код из письма</label>

              <input
                id="otp"
                type="text"
                inputmode="numeric"
                maxlength="6"
                class="reg-input w-100 p-2 otp-input"
                v-model.trim="otp"
                :disabled="loading.verify || loading.register"
                placeholder="например: 1234"
                @keyup.enter="verifyOtp"
              />

              <button
                class="submit-btn w-100 py-2 mt-3"
                :disabled="loading.verify || !otp || otp.length < 4"
                @click="verifyOtp"
              >
                <span v-if="loading.verify" class="spinner"></span>
                <span class="submit-btn-text">
                  {{ loading.verify ? "Проверяем..." : "Подтвердить" }}
                </span>
              </button>

              <button
                class="ghost-btn w-100 py-2 mt-2"
                :disabled="loading.verify || loading.register"
                @click="backToRegister"
              >
                Назад
              </button>

              <div class="otp-hint mt-3">
                Не пришёл код? Проверьте папку «Спам».
              </div>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { getHeader, apiDomain } from "@/config/config";

export default {
  name: "PersonReg1",
  data() {
    return {
      step: 1, // 1 = регистрация, 2 = otp
      login: {
        username: "",
        password: "",
        passwordRe: "",
      },
      otp: "",
      uiError: "",
      uiSuccess: "",
      redirectTimer: null,
      loading: {
        register: false,
        verify: false,
      },
    };
  },
  beforeDestroy() {
    if (this.redirectTimer) clearTimeout(this.redirectTimer);
  },
  methods: {
    clearMessages() {
      this.uiError = "";
      this.uiSuccess = "";
    },

    validatePasswordPolicy(username, password, passwordRe) {
      if (password !== passwordRe) return "Пароли не совпадают";
      if (password.length < 8) return "Пароль должен быть не менее 8 символов";
      if (!/[A-Z]/.test(password)) return "Пароль должен содержать хотя бы одну заглавную букву";
      if (!/[a-z]/.test(password)) return "Пароль должен содержать хотя бы одну строчную букву";
      if (!/[0-9]/.test(password)) return "Пароль должен содержать хотя бы одну цифру";
      if (!/[!@#$%^&*(),.?\":{}|<>]/.test(password))
        return "Пароль должен содержать хотя бы один специальный символ";
      if (/\s/.test(password)) return "Пароль не должен содержать пробелов";
      if (password.toLowerCase().includes((username || "").toLowerCase()))
        return "Пароль не должен содержать имя пользователя";
      if (password.toLowerCase().includes("password")) return "Пароль не должен содержать слово 'password'";
      if (password.toLowerCase().includes("1234")) return "Пароль не должен содержать последовательные цифры";
      if (password.toLowerCase().includes("qwerty")) return "Пароль не должен содержать последовательные буквы";
      if (password.toLowerCase().includes("admin")) return "Пароль не должен содержать слово 'admin'";
      if (password.toLowerCase().includes("letmein")) return "Пароль не должен содержать слово 'letmein'";
      if (password.toLowerCase().includes("welcome")) return "Пароль не должен содержать слово 'welcome'";
      return "";
    },

    async handleRegister() {
      this.clearMessages();
      const loginUrl = apiDomain + "/reg1";

      const username = (this.login.username || "").trim();
      const password = this.login.password;
      const passwordRe = this.login.passwordRe;

      const policyErr = this.validatePasswordPolicy(username, password, passwordRe);
      if (policyErr) {
        this.uiError = policyErr;
        return;
      }

      this.loading.register = true;

      try {
        const res = await axios.post(
          loginUrl,
          { username, password },
          { headers: getHeader() }
        );

        const ok =
          res.status === 200 &&
          (res.data === "success" ||
            res.data === "SUCCESS" ||
            (res.data && res.data.status === "success"));

        if (!ok) {
          this.uiError = "Не удалось зарегистрироваться. Попробуйте ещё раз.";
          return;
        }

        this.uiSuccess = "Аккаунт создан. Мы отправили код подтверждения на вашу почту.";
        this.step = 2;
        this.otp = "";
      } catch (e) {
        this.uiError = "Не удалось зарегистрироваться. Проверьте данные и попробуйте снова.";
      } finally {
        this.loading.register = false;
      }
    },

    async verifyOtp() {
      this.clearMessages();

      const verifyUrl = apiDomain + "/exchange/open/otp/verify";
      const email = (this.login.username || "").trim();
      const otp = (this.otp || "").trim();

      if (!email) {
        this.uiError = "Email не указан.";
        return;
      }
      if (!otp || otp.length < 4) {
        this.uiError = "Введите код из письма.";
        return;
      }

      this.loading.verify = true;

      try {
        const res = await axios.post(
          verifyUrl,
          { email, otp },
          { headers: getHeader() }
        );

        const ok =
          res.status === 200 &&
          (res.data === "success" ||
            res.data === "SUCCESS" ||
            (res.data && res.data.status === "success"));

        if (!ok) {
          this.uiError = "Неверный код. Проверьте и попробуйте снова.";
          return;
        }

        this.uiSuccess = "Код подтверждён ✅ Почта успешно подтверждена. Сейчас перенаправим на вход...";
        this.uiError = "";

        this.redirectTimer = setTimeout(() => {
          this.$router.push("/login");
        }, 1200);
      } catch (e) {
        this.uiError = "Неверный код. Проверьте и попробуйте снова.";
      } finally {
        this.loading.verify = false;
      }
    },

    backToRegister() {
      this.clearMessages();
      this.step = 1;
      this.otp = "";
    },
  },
};
</script>

<style scoped>
/* Background */
.login-right {
  background: var(--Neutrals-1, #141416);
  min-height: 110vh;
}

/* Layout */
.reg-form {
  display: block;
  width: 100%;
  max-width: 420px;
  margin: 0 auto;
  padding: 0 14px;
}

/* Card */
.auth-card {
  border-radius: 18px;
  padding: 22px 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(35, 38, 47, 0.7);
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.06);
  backdrop-filter: blur(10px);
}

/* Brand */
.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
}
.brand-dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: var(--Primary-1, #EFB914);
  box-shadow: 0 0 0 6px rgba(239, 185, 20, 0.16);
}
.brand-title {
  color: var(--Neutrals-8, #FCFCFD);
  font-family: Inter;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.2px;
}

/* Steps */
.steps {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 14px 0 18px;
}
.step {
  display: flex;
  align-items: center;
  gap: 10px;
  opacity: 0.75;
}
.step.active,
.step.done {
  opacity: 1;
}
.step-badge {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  font-family: Inter;
  font-weight: 800;
  font-size: 13px;
  color: #141416;
  background: rgba(239, 185, 20, 0.45);
  border: 1px solid rgba(239, 185, 20, 0.6);
}
.step.active .step-badge {
  background: var(--Primary-1, #EFB914);
  border-color: var(--Primary-1, #EFB914);
}
.step.done .step-badge {
  background: rgba(77, 205, 128, 0.9);
  border-color: rgba(77, 205, 128, 0.9);
}
.step-text {
  color: var(--Neutrals-8, #FCFCFD);
  font-family: Inter;
  font-size: 13px;
  font-weight: 700;
}
.step-line {
  flex: 1;
  height: 2px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
}
.step-line.active {
  background: rgba(239, 185, 20, 0.7);
}

/* Labels / Inputs */
.reg-label {
  color: var(--Neutrals-5, #B1B5C3);
  font-family: Inter;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.6px;
  line-height: 12px;
  text-transform: uppercase;
}
.reg-input {
  color: var(--Neutrals-8, #FCFCFD);
  font-family: Inter;
  font-size: 14px;
  font-weight: 600;
  line-height: 22px;
  background-color: rgba(20, 20, 22, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.08);
  outline: none;
  border-radius: 14px;
  transition: 0.18s ease;
}
.reg-input:focus {
  border-color: rgba(239, 185, 20, 0.55);
  box-shadow: 0 0 0 4px rgba(239, 185, 20, 0.12);
}
.reg-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Buttons */
.submit-btn {
  appearance: none;
  cursor: pointer;
  border-radius: 14px;
  border: 1px solid var(--Primary-1, #EFB914);
  background: linear-gradient(180deg, rgba(239, 185, 20, 1), rgba(239, 185, 20, 0.78));
  transition: transform 0.12s ease, filter 0.12s ease;
}
.submit-btn:hover {
  filter: brightness(1.03);
}
.submit-btn:active {
  transform: translateY(1px);
}
.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
.submit-btn-text {
  color: #141416;
  font-family: Inter;
  font-size: 15px;
  font-weight: 900;
  line-height: 16px;
}

.ghost-btn {
  appearance: none;
  cursor: pointer;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.06);
  color: var(--Neutrals-8, #FCFCFD);
  font-family: Inter;
  font-size: 14px;
  font-weight: 800;
  transition: 0.12s ease;
}
.ghost-btn:hover {
  background: rgba(255, 255, 255, 0.08);
}
.ghost-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Terms */
.terms-text {
  font-family: Inter;
  font-size: 12px;
  opacity: 0.9;
}
.terms-link {
  color: var(--Primary-1, #EFB914);
  font-weight: 800;
  text-decoration: none;
}
.terms-link:hover {
  text-decoration: underline;
}

/* Alerts */
.alert-box {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 14px;
  margin: 10px 0 2px;
  font-family: Inter;
  font-size: 13px;
  font-weight: 700;
}
.alert-dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}
.alert-error {
  color: #ffd6d6;
  background: rgba(255, 77, 77, 0.12);
  border: 1px solid rgba(255, 77, 77, 0.22);
}
.alert-error .alert-dot {
  background: rgba(255, 77, 77, 0.95);
}
.alert-success {
  color: #d6ffe6;
  background: rgba(77, 205, 128, 0.12);
  border: 1px solid rgba(77, 205, 128, 0.22);
  box-shadow: 0 10px 30px rgba(77, 205, 128, 0.1);
}
.alert-success .alert-dot {
  background: rgba(77, 205, 128, 0.95);
}

/* OTP */
.otp-head {
  margin-top: 6px;
}
.otp-title {
  color: var(--Neutrals-8, #FCFCFD);
  font-family: Inter;
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.4px;
}
.otp-subtitle {
  color: var(--Neutrals-4, #777E90);
  font-family: Inter;
  font-size: 13px;
  font-weight: 600;
  margin-top: 6px;
}
.otp-email {
  color: var(--Primary-1, #EFB914);
  font-weight: 900;
}
.otp-box {
  margin-top: 14px;
}
.otp-input {
  letter-spacing: 2px;
  font-weight: 900;
}

/* Spinner */
.spinner {
  display: inline-block;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  border: 2px solid rgba(20, 20, 22, 0.35);
  border-top-color: rgba(20, 20, 22, 0.95);
  margin-right: 8px;
  vertical-align: -3px;
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}
.fade-enter,
.fade-leave-to {
  opacity: 0;
}
.slide-fade-enter-active {
  transition: all 0.22s ease;
}
.slide-fade-leave-active {
  transition: all 0.16s ease;
}
.slide-fade-enter,
.slide-fade-leave-to {
  transform: translateY(6px);
  opacity: 0;
}
</style>
