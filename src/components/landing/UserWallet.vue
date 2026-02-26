<template>
  <div class="wallet-page">
    <!-- Заголовок -->
    <div class="d-flex justify-content-between align-items-start mb-3">
      <div>
        <h3 class="page-title mb-1">Мои Балансы</h3>
        <div class="page-subtitle">
          Всего кошельков: <span class="subtitle-strong">{{ wallets.length }}</span>
        </div>
      </div>

      <b-button
        variant="outline-light"
        class="btn-round"
        @click="fetchWallets"
      >
        ↻ Обновить
      </b-button>
    </div>

    <!-- Список кошельков -->
    <b-row>
      <b-col
        v-for="wallet in wallets"
        :key="wallet.walletId"
        lg="4"
        md="6"
        class="mb-4"
      >
        <div class="wallet-card">
          <div class="wallet-header">
            <div class="currency-badge">
              {{ wallet.currency }}
            </div>
            <small class="meta-muted">
              <!-- //Кошелёк №{{ wallet.walletId }} -->
               Баланс
            </small>
          </div>

          <div class="wallet-balance">
            {{ formatAmount(wallet.balance, wallet.currency) }}
          </div>

          <div class="wallet-meta">
            <div>
              <span class="label">Пользователь ID:</span>
              <span class="value">{{ wallet.userId }}</span>
            </div>
            <div>
              <span class="label">Создан:</span>
              <span class="value">{{ formatDate(wallet.createdDate) }}</span>
            </div>
            <div>
              <span class="label">Обновлён:</span>
              <span class="value">{{ formatDate(wallet.modifiedDate) }}</span>
            </div>
          </div>
        </div>
      </b-col>
    </b-row>

    <!-- Пусто -->
    <div v-if="wallets.length === 0" class="empty">
      <div class="empty-icon">👛</div>
      <div class="empty-title">Кошельки не найдены</div>
      <div class="empty-subtitle">Нажмите «Обновить», чтобы загрузить данные.</div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { apiDomain, getHeader } from "@/config/config";

export default {
  name: "UserWallet",
  data() {
    return {
      wallets: []
    };
  },
  methods: {
    fetchWallets() {
      axios
        .get(apiDomain + "/exchange/wallet/list", {
          headers: getHeader()
        })
        .then((response) => {
          this.wallets = Array.isArray(response.data) ? response.data : [];
        })
        .catch((error) => {
          console.error("Ошибка при загрузке кошельков!", error);
        });
    },

    formatAmount(amount, currency) {
      var cur = currency || "";
      var isKzt = String(cur).toUpperCase() === "KZT";
      var n = Number(amount || 0);

      return (
        new Intl.NumberFormat("ru-RU", {
          minimumFractionDigits: isKzt ? 0 : 2,
          maximumFractionDigits: isKzt ? 0 : 2
        }).format(n) +
        " " +
        cur
      );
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
    }
  },
  created() {
    this.fetchWallets();
  }
};
</script>

<style scoped>
/* Общий фон/отступ сверху */
.wallet-page{
  margin-top: 18px;
}

/* Заголовки (светлые) */
.page-title{
  color: #FCFCFD;          /* светлый */
  font-weight: 800;
  letter-spacing: -0.3px;
  margin-top: 6px;         /* отступ сверху */
}

.page-subtitle{
  color: #B1B5C3;          /* светло-серый */
  font-size: 13px;
}

.subtitle-strong{
  color: #E6E8EC;
  font-weight: 700;
}

/* Кнопка */
.btn-round{
  border-radius: 12px;
  padding: 8px 14px;
}

/* Карточка кошелька */
.wallet-card {
  background: rgba(24, 25, 29, 0.55);
  border-radius: 16px;
  padding: 18px;
  border: 1px solid rgba(53, 57, 69, 0.85);
  transition: box-shadow 0.2s ease, transform 0.2s ease, background 0.2s ease;
}

.wallet-card:hover {
  background: rgba(35, 38, 47, 0.72);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.18);
  transform: translateY(-2px);
}

.wallet-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.currency-badge {
  background: rgba(239, 185, 20, 0.14);
  color: #EFB914;
  font-weight: 800;
  padding: 6px 12px;
  border-radius: 999px;
  font-size: 13px;
  border: 1px solid rgba(239, 185, 20, 0.35);
}

.meta-muted{
  color: #B1B5C3;
}

/* Баланс */
.wallet-balance {
  font-size: 28px;
  font-weight: 900;
  margin-bottom: 12px;
  color: #FCFCFD;
  letter-spacing: -0.4px;
}

/* Метаданные */
.wallet-meta {
  font-size: 13px;
  color: #B1B5C3;
}

.wallet-meta div {
  margin-bottom: 6px;
}

.label {
  font-weight: 700;
  color: #E6E8EC;
  margin-right: 6px;
}

.value{
  color: #B1B5C3;
}

/* Пустое состояние */
.empty{
  margin-top: 28px;
  text-align: center;
  padding: 30px;
  border: 1px dashed rgba(177, 181, 195, 0.35);
  border-radius: 16px;
  background: rgba(24, 25, 29, 0.35);
}

.empty-icon{
  font-size: 34px;
  margin-bottom: 10px;
}

.empty-title{
  color: #FCFCFD;
  font-weight: 800;
  margin-bottom: 4px;
}

.empty-subtitle{
  color: #B1B5C3;
  font-size: 13px;
}
</style>
