<template>
  <div class="dw-page">
    <!-- Header -->
    <div class="d-flex justify-content-between align-items-start mb-3">
      <div>
        <h3 class="page-title mb-1">Мои цифровые кошельки</h3>
        <div class="page-subtitle">
          Всего: <span class="subtitle-strong">{{ wallets.length }}</span>
        </div>
      </div>

      <div class="d-flex">
        <b-button
          variant="outline-light"
          class="btn-round mr-2"
          @click="fetchWallets"
          :disabled="loadingList"
        >
          ↻ Обновить
        </b-button>

        <b-button variant="primary" class="btn-round btn-primary-soft" @click="openCreate">
          + Добавить
        </b-button>
      </div>
    </div>

    <!-- Create Card -->
    <b-collapse :visible="showCreate">
      <div class="create-card mb-4">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <div class="create-title">Создать цифровой кошелёк</div>
          <b-button size="sm" variant="outline-light" class="btn-x" @click="closeCreate">✕</b-button>
        </div>

        <div class="create-sub mb-3">
          Выберите тип и заполните реквизиты. Для <b>Банковского счёта</b> — номер счёта, для <b>Крипто</b> — хэш/адрес.
        </div>

        <b-row>
          <b-col md="4" class="mb-3">
            <label class="field-label">Тип кошелька</label>
            <b-form-select v-model="form.walletType" :options="walletTypeOptions" class="dark-input" />
          </b-col>

          <b-col md="8" class="mb-3">
            <label class="field-label">
              {{ form.walletType === 'BankAccount' ? 'Банковский счёт' : 'Крипто-адрес / Хэш' }}
            </label>
            <b-input-group class="dark-input-group">
              <b-form-input
                v-model="primaryValue"
                class="dark-input"
                :placeholder="form.walletType === 'BankAccount'
                  ? 'Введите номер счёта / IBAN'
                  : 'Введите адрес кошелька / хэш'"
              />
              <b-input-group-append>
                <b-button variant="outline-light" class="btn-ghost" @click="pasteFromClipboard">
                  Вставить
                </b-button>
              </b-input-group-append>
            </b-input-group>
            <div class="field-hint">
              {{ form.walletType === 'BankAccount'
                ? 'Пример: KZxx....'
                : 'Пример: 0x... или BTC/USDT адрес' }}
            </div>
          </b-col>

          <b-col md="12" class="mb-3">
            <label class="field-label">Название кошелька</label>
            <b-form-input
              v-model="form.walletName"
              class="dark-input"
              placeholder="Например: Мой Halyk / Binance USDT / Кошелёк для зарплаты"
            />
          </b-col>
        </b-row>

        <div class="d-flex align-items-center justify-content-between flex-wrap">
          <div class="small-muted">
            Пользователь: <span class="subtitle-strong">{{ safeUserId }}</span>
          </div>

          <div class="d-flex mt-3 mt-md-0">
            <b-button variant="outline-light" class="btn-round mr-2" @click="resetForm" :disabled="creating">
              Очистить
            </b-button>

            <b-button
              variant="success"
              class="btn-round btn-success-soft"
              @click="createWallet"
              :disabled="creating || !canSubmit"
            >
              <span v-if="!creating">Сохранить</span>
              <span v-else>Сохранение…</span>
            </b-button>
          </div>
        </div>

        <div v-if="error" class="alert-soft danger mt-3">
          <b-icon icon="exclamation-triangle" class="mr-2"></b-icon>
          {{ error }}
        </div>

        <div v-if="success" class="alert-soft success mt-3">
          <b-icon icon="check-circle" class="mr-2"></b-icon>
          {{ success }}
        </div>
      </div>
    </b-collapse>

    <!-- ✅ Split lists -->
    <div class="dw-split">
      <!-- Bank accounts -->
      <div class="dw-section bank">
        <div class="dw-section-head">
          <div class="dw-sec-title">
            🏦 Банковские счета
            <span class="dw-sec-count">{{ bankWallets.length }}</span>
          </div>
          <div class="dw-sec-sub">Счета / IBAN для фиатных переводов</div>
        </div>

        <b-row>
          <b-col
            v-for="w in bankWallets"
            :key="'bank-' + w.digitalWalletId"
            lg="4"
            md="6"
            class="mb-4"
          >
            <div class="dw-card dw-card-bank">
              <div class="dw-header">
                <div class="type-badge badge-bank">
                  🏦 Банковский счёт
                </div>
                <small class="meta-muted">№{{ w.digitalWalletId }}</small>
              </div>

              <div class="dw-title">{{ w.walletName || 'Без названия' }}</div>

              <div class="dw-value">
                <span class="mono">{{ displayValue(w) }}</span>
                <b-button
                  size="sm"
                  variant="outline-light"
                  class="btn-copy btn-copy-bank"
                  @click="copyToClipboard(displayValue(w))"
                  :disabled="!displayValue(w)"
                >
                  <b-icon icon="clipboard"></b-icon>
                </b-button>
              </div>

              <div class="dw-meta">
                <div><span class="label">User ID:</span><span class="value">{{ w.userId }}</span></div>
                <div><span class="label">Создан:</span><span class="value">{{ formatDate(w.createdDate) }}</span></div>
                <div><span class="label">Обновлён:</span><span class="value">{{ formatDate(w.modifiedDate) }}</span></div>
              </div>
            </div>
          </b-col>
        </b-row>

        <div v-if="!loadingList && bankWallets.length === 0" class="empty-mini empty-mini-bank">
          Банковских счетов нет.
        </div>
      </div>

      <!-- Crypto wallets -->
      <div class="dw-section crypto">
        <div class="dw-section-head">
          <div class="dw-sec-title">
            🪙 Крипто-кошельки
            <span class="dw-sec-count">{{ cryptoWallets.length }}</span>
          </div>
          <div class="dw-sec-sub">Адреса / хэши для криптовалют</div>
        </div>

        <b-row>
          <b-col
            v-for="w in cryptoWallets"
            :key="'crypto-' + w.digitalWalletId"
            lg="4"
            md="6"
            class="mb-4"
          >
            <div class="dw-card dw-card-crypto">
              <div class="dw-header">
                <div class="type-badge badge-crypto">
                  🪙 Крипто
                </div>
                <small class="meta-muted">№{{ w.digitalWalletId }}</small>
              </div>

              <div class="dw-title">{{ w.walletName || 'Без названия' }}</div>

              <div class="dw-value">
                <span class="mono">{{ displayValue(w) }}</span>
                <b-button
                  size="sm"
                  variant="outline-light"
                  class="btn-copy btn-copy-crypto"
                  @click="copyToClipboard(displayValue(w))"
                  :disabled="!displayValue(w)"
                >
                  <b-icon icon="clipboard"></b-icon>
                </b-button>
              </div>

              <div class="dw-meta">
                <div><span class="label">User ID:</span><span class="value">{{ w.userId }}</span></div>
                <div><span class="label">Создан:</span><span class="value">{{ formatDate(w.createdDate) }}</span></div>
                <div><span class="label">Обновлён:</span><span class="value">{{ formatDate(w.modifiedDate) }}</span></div>
              </div>
            </div>
          </b-col>
        </b-row>

        <div v-if="!loadingList && cryptoWallets.length === 0" class="empty-mini empty-mini-crypto">
          Крипто-кошельков нет.
        </div>
      </div>
    </div>

    <!-- Empty (all) -->
    <div v-if="!loadingList && wallets.length === 0" class="empty">
      <div class="empty-icon">💳</div>
      <div class="empty-title">Цифровые кошельки не найдены</div>
      <div class="empty-subtitle">Нажмите «Добавить», чтобы создать первый кошелёк.</div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { apiDomain, getHeader } from "@/config/config";
import { mapState } from "vuex";

export default {
  name: "DigitalWallet",
  data() {
    return {
      wallets: [],
      loadingList: false,
      creating: false,
      showCreate: false,

      // form
      form: {
        walletType: "BankAccount",
        walletName: ""
      },
      primaryValue: "",

      error: "",
      success: ""
    };
  },
  computed: {
    ...mapState(["loginedUser"]),
    safeUserId() {
      return this.loginedUser && this.loginedUser.id ? this.loginedUser.id : null;
    },
    walletTypeOptions() {
      return [
        { value: "BankAccount", text: "Банковский счёт" },
        { value: "Crypto", text: "Крипто" }
      ];
    },
    canSubmit() {
      if (!this.safeUserId) return false;
      if (!this.form.walletType) return false;
      if (!this.primaryValue || !String(this.primaryValue).trim()) return false;
      if (!this.form.walletName || !String(this.form.walletName).trim()) return false;
      return true;
    },

    // ✅ split lists
    bankWallets() {
      return (this.wallets || []).filter((w) => this.normalizeType(w.walletType) === "BankAccount");
    },
    cryptoWallets() {
      return (this.wallets || []).filter((w) => this.normalizeType(w.walletType) !== "BankAccount");
    }
  },
  methods: {
    openCreate() {
      this.showCreate = true;
      this.error = "";
      this.success = "";
    },
    closeCreate() {
      this.showCreate = false;
      this.error = "";
      this.success = "";
    },
    resetForm() {
      this.form.walletType = "BankAccount";
      this.form.walletName = "";
      this.primaryValue = "";
      this.error = "";
      this.success = "";
    },

    normalizeType(t) {
      var v = (t || "").toString();
      if (!v) return "Crypto";
      v = v.toLowerCase();
      if (v === "bankaccount" || v === "bank_account" || v === "bank") return "BankAccount";
      return "Crypto";
    },

    displayValue(w) {
      if (!w) return "";
      var type = this.normalizeType(w.walletType);
      if (type === "BankAccount") return w.bankAccount ? String(w.bankAccount) : "";
      return w.walletHash ? String(w.walletHash) : "";
    },

    fetchWallets() {
      this.loadingList = true;
      this.error = "";
      axios
        .get(apiDomain + "/exchange/digitalwallet/list", { headers: getHeader() })
        .then((res) => {
          this.wallets = Array.isArray(res.data) ? res.data : [];
        })
        .catch((e) => {
          console.error(e);
          this.error = "Не удалось загрузить список кошельков. Попробуйте позже.";
        })
        .finally(() => {
          this.loadingList = false;
        });
    },

    createWallet() {
      this.error = "";
      this.success = "";
      if (!this.canSubmit) {
        this.error = "Заполните все поля перед сохранением.";
        return;
      }

      this.creating = true;

      var type = this.form.walletType;
      var payload = {
        userId: this.safeUserId,
        walletType: type,
        walletName: String(this.form.walletName || "").trim(),
        bankAccount: null,
        walletHash: null
      };

      if (type === "BankAccount") {
        payload.bankAccount = String(this.primaryValue || "").trim();
      } else {
        payload.walletHash = String(this.primaryValue || "").trim();
      }

      axios
        .post(apiDomain + "/exchange/digitalwallet/create", payload, { headers: getHeader() })
        .then(() => {
          this.success = "Кошелёк успешно создан.";
          this.toast("Кошелёк успешно создан.", "Готово", "success");
          this.resetForm();
          this.showCreate = false;
          this.fetchWallets();
        })
        .catch((e) => {
          console.error(e);
          this.error = "Не удалось создать кошелёк. Проверьте данные и попробуйте снова.";
          this.toast(this.error, "Ошибка", "danger");
        })
        .finally(() => {
          this.creating = false;
        });
    },

    formatDate(date) {
      if (!date) return "-";
      return new Date(date).toLocaleString("ru-RU", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    },

    toast(message, title, variant) {
      if (this.$bvToast) {
        this.$bvToast.toast(message, {
          title: title || "Сообщение",
          variant: variant || "info",
          solid: true,
          toaster: "b-toaster-top-center",
          autoHideDelay: 2600
        });
      }
    },

    copyToClipboard(text) {
      var value = text ? String(text) : "";
      if (!value) {
        this.toast("Нечего копировать.", "Внимание", "warning");
        return;
      }

      if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          () => this.toast("Скопировано в буфер обмена.", "Готово", "success"),
          () => this.fallbackCopy(value)
        );
        return;
      }
      this.fallbackCopy(value);
    },

    fallbackCopy(value) {
      try {
        var el = document.createElement("textarea");
        el.value = value;
        el.setAttribute("readonly", "");
        el.style.position = "absolute";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
        this.toast("Скопировано в буфер обмена.", "Готово", "success");
      } catch (e) {
        this.toast("Не удалось скопировать. Скопируйте вручную.", "Ошибка", "danger");
      }
    },

    pasteFromClipboard() {
      if (navigator && navigator.clipboard && navigator.clipboard.readText) {
        navigator.clipboard.readText().then(
          (txt) => {
            if (txt) this.primaryValue = txt;
          },
          () => {
            this.toast("Не удалось вставить из буфера обмена.", "Ошибка", "warning");
          }
        );
      } else {
        this.toast("Вставка из буфера обмена не поддерживается в этом браузере.", "Внимание", "warning");
      }
    }
  },
  created() {
    this.fetchWallets();
  }
};
</script>

<style scoped>
/* Similar dark UX like your balance page */
.dw-page{ margin-top: 18px; }

/* Titles */
.page-title{ color:#FCFCFD; font-weight:800; letter-spacing:-0.3px; margin-top:6px; }
.page-subtitle{ color:#B1B5C3; font-size:13px; }
.subtitle-strong{ color:#E6E8EC; font-weight:700; }

/* Buttons */
.btn-round{ border-radius:12px; padding:8px 14px; }
.btn-primary-soft{ font-weight:800; box-shadow:0 18px 40px rgba(99,102,241,0.18); }
.btn-success-soft{ font-weight:800; box-shadow:0 18px 40px rgba(34,197,94,0.16); }
.btn-x{ border-radius:12px; }

/* Create card */
.create-card{
  background: rgba(24, 25, 29, 0.55);
  border-radius: 16px;
  padding: 18px;
  border: 1px solid rgba(53, 57, 69, 0.85);
}
.create-title{ color:#FCFCFD; font-weight:900; letter-spacing:-0.2px; }
.create-sub{ color:#B1B5C3; font-size:13px; }

/* Inputs (dark) */
.field-label{
  color:#E6E8EC;
  font-weight:800;
  font-size:12px;
  letter-spacing:.2px;
  text-transform:uppercase;
  margin-bottom:6px;
}
.field-hint{ color:#B1B5C3; font-size:12px; margin-top:6px; }
.dark-input{
  background: rgba(35, 38, 47, 0.72) !important;
  border: 1px solid rgba(53, 57, 69, 0.9) !important;
  color: #FCFCFD !important;
  border-radius: 14px !important;
  height: 44px;
}
.dark-input:focus{
  box-shadow: 0 0 0 0.2rem rgba(239,185,20,0.15) !important;
  border-color: rgba(239,185,20,0.55) !important;
}
.dark-input-group :deep(.input-group-append .btn){ height:44px; border-radius:14px; }
.btn-ghost{
  border: 1px solid rgba(255,255,255,0.16) !important;
  background: rgba(255,255,255,0.03) !important;
  color: #E6E8EC !important;
  font-weight: 800;
}

/* Alerts */
.alert-soft{ border-radius:14px; padding:12px 14px; font-weight:700; font-size:13px; }
.alert-soft.danger{
  color:#fecaca;
  background: rgba(239, 68, 68, 0.10);
  border: 1px solid rgba(239, 68, 68, 0.22);
}
.alert-soft.success{
  color:#bbf7d0;
  background: rgba(34, 197, 94, 0.10);
  border: 1px solid rgba(34, 197, 94, 0.22);
}
.small-muted{ color:#B1B5C3; font-size:13px; }

/* ✅ Split sections */
.dw-split{
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}
@media (min-width: 992px){
  .dw-split{
    grid-template-columns: 1fr 1fr; /* side-by-side on desktop */
    align-items: start;
  }
}

.dw-section{
  border-radius: 18px;
  padding: 14px 12px 4px;
  border: 1px solid rgba(53, 57, 69, 0.70);
  background: rgba(17, 18, 22, 0.20);
}
.dw-section.bank{
  box-shadow: 0 18px 44px rgba(59, 130, 246, 0.08);
}
.dw-section.crypto{
  box-shadow: 0 18px 44px rgba(239, 185, 20, 0.10);
}

.dw-section-head{
  padding: 6px 6px 14px;
}
.dw-sec-title{
  color:#FCFCFD;
  font-weight: 950;
  letter-spacing: -0.2px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.dw-sec-count{
  display:inline-flex;
  align-items:center;
  justify-content:center;
  height: 22px;
  min-width: 28px;
  padding: 0 10px;
  border-radius: 999px;
  font-weight: 900;
  font-size: 12px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.10);
  color: #E6E8EC;
}
.dw-sec-sub{
  margin-top: 6px;
  color: #B1B5C3;
  font-size: 12px;
}

/* Wallet card list */
.dw-card{
  background: rgba(24, 25, 29, 0.55);
  border-radius: 16px;
  padding: 18px;
  border: 1px solid rgba(53, 57, 69, 0.85);
  transition: box-shadow 0.2s ease, transform 0.2s ease, background 0.2s ease;
}
.dw-card:hover{
  background: rgba(35, 38, 47, 0.72);
  box-shadow: 0 10px 24px rgba(0,0,0,0.18);
  transform: translateY(-2px);
}

/* ✅ different colors by type */
.dw-card-bank{
  border-color: rgba(59,130,246,0.22);
  background: linear-gradient(135deg, rgba(59,130,246,0.10), rgba(24,25,29,0.55));
}
.dw-card-crypto{
  border-color: rgba(239,185,20,0.28);
  background: linear-gradient(135deg, rgba(239,185,20,0.12), rgba(24,25,29,0.55));
}

.dw-header{ display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; }
.meta-muted{ color:#B1B5C3; }

.type-badge{
  padding: 6px 12px;
  border-radius: 999px;
  font-weight: 900;
  font-size: 12px;
  border: 1px solid rgba(255,255,255,0.10);
  background: rgba(255,255,255,0.03);
}
.badge-bank{
  color: #93c5fd;
  border-color: rgba(147,197,253,0.25);
  background: rgba(59,130,246,0.10);
}
.badge-crypto{
  color: #EFB914;
  border-color: rgba(239,185,20,0.35);
  background: rgba(239,185,20,0.12);
}

.dw-title{ color:#FCFCFD; font-weight:900; font-size:16px; letter-spacing:-0.2px; margin-bottom:10px; }

.dw-value{
  display:flex;
  align-items:center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 14px;
  background: rgba(0,0,0,0.18);
  border: 1px solid rgba(255,255,255,0.08);
  margin-bottom: 12px;
}
.mono{
  color:#E6E8EC;
  font-weight:800;
  font-size:13px;
  word-break: break-all;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono","Courier New", monospace;
}
.btn-copy{
  border-radius: 12px;
  padding: 6px 10px;
  border: 1px solid rgba(255,255,255,0.16) !important;
  background: rgba(255,255,255,0.03) !important;
  color: #E6E8EC !important;
}
.btn-copy-bank{
  border-color: rgba(59,130,246,0.35) !important;
}
.btn-copy-crypto{
  border-color: rgba(239,185,20,0.45) !important;
}

/* Meta */
.dw-meta{ font-size:13px; color:#B1B5C3; }
.dw-meta div{ margin-bottom:6px; }
.label{ font-weight:800; color:#E6E8EC; margin-right:6px; }
.value{ color:#B1B5C3; }

/* Empty */
.empty{
  margin-top: 28px;
  text-align: center;
  padding: 30px;
  border: 1px dashed rgba(177, 181, 195, 0.35);
  border-radius: 16px;
  background: rgba(24, 25, 29, 0.35);
}
.empty-icon{ font-size:34px; margin-bottom:10px; }
.empty-title{ color:#FCFCFD; font-weight:800; margin-bottom:4px; }
.empty-subtitle{ color:#B1B5C3; font-size:13px; }

.empty-mini{
  margin: 0 8px 14px;
  padding: 12px 14px;
  border-radius: 14px;
  font-weight: 800;
  font-size: 13px;
  border: 1px dashed rgba(255,255,255,0.14);
  color: #B1B5C3;
  background: rgba(0,0,0,0.14);
}
.empty-mini-bank{
  border-color: rgba(59,130,246,0.22);
}
.empty-mini-crypto{
  border-color: rgba(239,185,20,0.26);
}
</style>
