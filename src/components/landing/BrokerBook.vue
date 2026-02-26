<template>
  <b-container fluid class="book-page">
    <!-- TOP HEADER -->
    <b-row class="px-3 px-md-5 pt-4 pb-3">
      <b-col cols="12" md="7" class="mb-3 mb-md-0">
        <h2 class="page-title mb-1">Моя брокерская книга</h2>
        <div class="page-subtitle">
          История ваших ордеров и статусов обработки.
        </div>
      </b-col>

      <b-col cols="12" md="5" class="d-flex justify-content-md-end align-items-start">
        <div class="help-pill">
          <span class="help-muted">Как продать криптовалюту на Payton</span>
          <a class="help-link" href="javascript:void(0)">Узнать сейчас</a>
          <span class="help-arrow">›</span>
        </div>
      </b-col>
    </b-row>

    <!-- MAIN CARD -->
    <b-row class="px-3 px-md-5 pb-4">
      <b-col cols="12">
        <div class="panel shadow-soft">
          <!-- back -->
          <div class="d-flex align-items-center mb-3">
            <b-button variant="link" class="btn-back p-0" @click="goBack">
              <span class="back-icon">←</span>
              <span class="back-text">Назад</span>
            </b-button>

            <div class="ml-auto d-flex align-items-center">
              <b-button
                variant="outline-light"
                class="btn-round mr-2"
                @click="listMyOrders"
                :disabled="loading"
              >
                ↻ Обновить
              </b-button>

              <b-form-input
                v-model="q"
                class="search dark-input d-none d-md-block"
                placeholder="Поиск: № ордера, монета, статус…"
              />
            </div>
          </div>

          <!-- Mobile search -->
          <div class="d-md-none mb-3">
            <b-form-input
              v-model="q"
              class="search dark-input"
              placeholder="Поиск: № ордера, монета, статус…"
            />
          </div>

          <!-- Summary chips -->
          <div class="chips mb-3">
            <div class="chip" :class="{active: statusFilter==='ALL'}" @click="statusFilter='ALL'">Все</div>
            <div class="chip" :class="{active: statusFilter==='PENDING'}" @click="statusFilter='PENDING'">PENDING</div>
            <div class="chip" :class="{active: statusFilter==='INPROGRESS'}" @click="statusFilter='INPROGRESS'">INPROGRESS</div>
            <div class="chip" :class="{active: statusFilter==='CONFIRMED'}" @click="statusFilter='CONFIRMED'">CONFIRMED</div>
            <div class="chip" :class="{active: statusFilter==='DECLINED'}" @click="statusFilter='DECLINED'">DECLINED</div>

            <div class="ml-auto small-muted d-none d-md-block">
              Всего: <span class="strong">{{ filteredCoins.length }}</span>
            </div>
          </div>

          <!-- Table header (desktop) -->
          <div class="table-head d-none d-lg-block">
            <b-row class="m-0">
              <b-col lg="1" class="px-2"><span class="th">Ордер</span></b-col>
              <b-col lg="2" class="px-2"><span class="th">Ресурс</span></b-col>
              <b-col lg="2" class="px-2"><span class="th">Статус</span></b-col>
              <b-col lg="1" class="px-2"><span class="th">Кол-во</span></b-col>
              <b-col lg="2" class="px-2"><span class="th">Комментарий</span></b-col>
              <b-col lg="1" class="px-2 text-center"><span class="th">Тип</span></b-col>
              <b-col lg="2" class="px-2"><span class="th">Действие</span></b-col>
              <b-col lg="1" class="px-2 text-right"><span class="th">Время</span></b-col>
            </b-row>
          </div>

          <!-- Divider -->
          <div class="sep my-2 d-none d-lg-block"></div>

          <!-- Loading -->
          <div v-if="loading" class="loading-box">
            <div class="spinner mr-2"></div>
            Загружаем ордера…
          </div>

          <!-- Empty -->
          <div v-else-if="filteredCoins.length === 0" class="empty">
            <div class="empty-icon">📘</div>
            <div class="empty-title">Список ордеров пуст</div>
            <div class="empty-subtitle">Попробуйте изменить фильтр или нажмите «Обновить».</div>
          </div>

          <!-- Desktop rows -->
          <div v-else class="d-none d-lg-block">
            <b-row
              class="m-0 row-item align-items-center"
              v-for="(c, ci) in filteredCoins"
              :key="ci"
            >
              <b-col lg="1" class="px-2">
                <div class="mono strong">#{{ c.exchangeId }}</div>
              </b-col>

              <b-col lg="2" class="px-2">
                <div class="d-flex align-items-center">
                  <img :src="c.coinImage" width="28" height="28" class="coin-img" />
                  <div class="ml-2">
                    <div class="strong">{{ c.coinSymbol }}</div>
                    <div class="small-muted">ID: {{ c.coinId }}</div>
                  </div>
                </div>
              </b-col>

              <b-col lg="2" class="px-2">
                <b-badge :variant="statusVariant(c.exchangeStatus)" class="pill-badge">
                  {{ c.exchangeStatus }}
                </b-badge>
              </b-col>

              <!-- ✅ FIXED: wrap long quantity -->
              <b-col lg="1" class="px-2">
                <div class="strong qty-wrap">{{ c.buyCount }}</div>
              </b-col>

              <b-col lg="2" class="px-2">
                <div class="comment-badge" :class="commentClass(c.exchangeStatus)">
                  {{ c.sysComment || '—' }}
                </div>
              </b-col>

              <b-col lg="1" class="px-2 text-center">
                <b-badge :variant="c.exType === 'BUY' ? 'primary' : 'danger'" class="pill-badge">
                  {{ c.exType }}
                </b-badge>
              </b-col>

              <b-col lg="2" class="px-2">
                <b-button
                  size="sm"
                  variant="outline-light"
                  class="btn-round btn-action"
                  @click="showStModal(c.exchangeId)"
                >
                  Изменить статус
                </b-button>
              </b-col>

              <b-col lg="1" class="px-2 text-right">
                <div class="small-muted">{{ formatDate(c.createdDate) }}</div>
              </b-col>
            </b-row>
          </div>

          <!-- Mobile / tablet cards -->
          <div v-if="!loading" class="d-lg-none">
            <div
              v-for="(c, ci) in filteredCoins"
              :key="'m-' + ci"
              class="card-item mb-3"
            >
              <div class="d-flex justify-content-between align-items-start">
                <div class="d-flex align-items-center">
                  <img :src="c.coinImage" width="34" height="34" class="coin-img" />
                  <div class="ml-2">
                    <div class="strong">
                      {{ c.coinSymbol }} <span class="small-muted">(#{{ c.exchangeId }})</span>
                    </div>

                    <!-- ✅ FIXED: wrap long quantity (mobile) -->
                    <div class="small-muted">
                      Кол-во:
                      <span class="strong qty-wrap-inline">{{ c.buyCount }}</span>
                    </div>
                  </div>
                </div>

                <div class="text-right">
                  <b-badge :variant="statusVariant(c.exchangeStatus)" class="pill-badge">
                    {{ c.exchangeStatus }}
                  </b-badge>
                  <div class="mt-2">
                    <b-badge :variant="c.exType === 'BUY' ? 'primary' : 'danger'" class="pill-badge">
                      {{ c.exType }}
                    </b-badge>
                  </div>
                </div>
              </div>

              <div class="mt-3 d-flex justify-content-between align-items-center">
                <div class="comment-badge w-100 mr-2" :class="commentClass(c.exchangeStatus)">
                  {{ c.sysComment || 'Комментарий отсутствует' }}
                </div>

                <b-button
                  size="sm"
                  variant="outline-light"
                  class="btn-round btn-action"
                  @click="showStModal(c.exchangeId)"
                >
                  Статус
                </b-button>
              </div>

              <div class="mt-3 small-muted">
                Время: <span class="strong">{{ formatDate(c.createdDate) }}</span>
              </div>
            </div>
          </div>
        </div>
      </b-col>
    </b-row>

    <!-- MODAL -->
    <b-modal
      id="stModal"
      title="Изменить статус"
      header-class="modal-head"
      body-class="modal-body-dark"
      footer-class="modal-foot"
      hide-footer
      centered
    >
      <b-row>
        <b-col cols="12" class="mb-3">
          <label class="field-label">Комментарий</label>
          <b-form-textarea
            v-model="stForm.sysComment"
            id="sysComment"
            rows="3"
            max-rows="6"
            class="dark-input area"
            placeholder="Введите комментарий…"
          />
        </b-col>

        <b-col cols="12" class="mb-3">
          <label class="field-label">Файл</label>
          <b-form-file
            v-model="stForm.file"
            class="dark-file"
            browse-text="Выбрать"
            placeholder="Файл не выбран"
          />
          <div class="small-muted mt-1">Если не нужен — оставьте пустым.</div>
        </b-col>

        <b-col cols="12">
          <b-row>
            <b-col cols="6" class="pr-1">
              <b-button
                block
                variant="success"
                class="btn-round btn-success-soft"
                @click="changeStatus"
              >
                Сохранить
              </b-button>
            </b-col>
            <b-col cols="6" class="pl-1">
              <b-button
                block
                variant="outline-light"
                class="btn-round"
                @click="hideModal"
              >
                Отмена
              </b-button>
            </b-col>
          </b-row>
        </b-col>
      </b-row>
    </b-modal>
  </b-container>
</template>

<script>
import axios from "axios";
import { apiDomain, getHeader } from "@/config/config";

export default {
  name: "MyBrokerBook",
  data() {
    return {
      coins: [],
      loading: false,
      q: "",
      statusFilter: "ALL",
      stForm: {
        exchangeId: 0,
        sysComment: "",
        exchangeStatus: "PENDING",
        file: null
      }
    };
  },
  computed: {
    filteredCoins() {
      var list = Array.isArray(this.coins) ? this.coins : [];
      var query = (this.q || "").toString().toLowerCase().trim();
      var status = this.statusFilter;

      if (status && status !== "ALL") {
        list = list.filter((x) => String(x.exchangeStatus || "") === status);
      }

      if (!query) return list;

      return list.filter((c) => {
        var exId = String(c.exchangeId || "").toLowerCase();
        var sym = String(c.coinSymbol || "").toLowerCase();
        var st = String(c.exchangeStatus || "").toLowerCase();
        var typ = String(c.exType || "").toLowerCase();
        var comm = String(c.sysComment || "").toLowerCase();
        return (
          exId.indexOf(query) > -1 ||
          sym.indexOf(query) > -1 ||
          st.indexOf(query) > -1 ||
          typ.indexOf(query) > -1 ||
          comm.indexOf(query) > -1
        );
      });
    }
  },
  methods: {
    goBack() {
      if (window.history.length > 1) window.history.back();
      else this.$router.push("/landing");
    },

    formatDate(d) {
      if (!d) return "-";
      try {
        return new Date(d).toLocaleString("ru-RU", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit"
        });
      } catch (e) {
        return String(d);
      }
    },

    statusVariant(st) {
      var s = String(st || "");
      if (s === "PENDING") return "warning";
      if (s === "DECLINED") return "danger";
      if (s === "INPROGRESS") return "primary";
      if (s === "CONFIRMED") return "success";
      return "secondary";
    },

    commentClass(st) {
      var s = String(st || "");
      if (s === "PENDING") return "c-warning";
      if (s === "DECLINED") return "c-danger";
      if (s === "INPROGRESS") return "c-primary";
      if (s === "CONFIRMED") return "c-success";
      return "c-muted";
    },

    showStModal(exchangeId) {
      this.stForm.exchangeId = exchangeId;
      this.$bvModal.show("stModal");
    },

    hideModal() {
      this.$bvModal.hide("stModal");
      this.stForm = {
        exchangeId: 0,
        sysComment: "",
        exchangeStatus: "PENDING",
        file: null
      };
    },

    changeStatus() {
      if (!this.stForm.exchangeId) {
        this.toast("Не выбран ордер.", "Ошибка", "danger");
        return;
      }

      axios
        .post(apiDomain + "/exchange/client/changestatus", this.stForm, {
          headers: getHeader()
        })
        .then(() => {
          this.hideModal();
          this.listMyOrders();
          this.toast("Статус обновлён.", "Готово", "success");
        })
        .catch((error) => {
          console.log(error);
          this.toast("Не удалось обновить статус.", "Ошибка", "danger");
        });
    },

    listMyOrders() {
      this.loading = true;
      axios
        .post(apiDomain + "/exchange/currentlist", {}, { headers: getHeader() })
        .then((response) => {
          this.coins = Array.isArray(response.data) ? response.data : [];
        })
        .catch((error) => {
          console.log(error);
          this.coins = [];
        })
        .finally(() => {
          this.loading = false;
        });
    },

    toast(msg, title, variant) {
      if (!this.$bvToast) return;
      this.$bvToast.toast(msg, {
        title: title || "Сообщение",
        variant: variant || "info",
        solid: true,
        toaster: "b-toaster-top-center",
        autoHideDelay: 2400
      });
    }
  },
  mounted() {
    this.listMyOrders();
  }
};
</script>

<style scoped>
/* PAGE */
.book-page {
  padding-bottom: 30px;
}

/* TITLE */
.page-title {
  color: #FCFCFD;
  font-weight: 900;
  letter-spacing: -0.6px;
  line-height: 1.1;
}
.page-subtitle {
  color: #B1B5C3;
  font-size: 13px;
}

/* HELP */
.help-pill {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 999px;
  border: 1px solid rgba(53, 57, 69, 0.9);
  background: rgba(24, 25, 29, 0.45);
  max-width: 100%;
}
.help-muted {
  color: #B1B5C3;
  font-size: 12px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 230px;
}
.help-link {
  color: #E6E8EC;
  font-size: 12px;
  text-decoration: none;
  font-weight: 800;
  white-space: nowrap;
}
.help-arrow {
  color: #E6E8EC;
  font-weight: 900;
}

/* PANEL */
.panel {
  border-radius: 16px;
  background: rgba(24, 25, 29, 0.55);
  border: 1px solid rgba(53, 57, 69, 0.85);
  padding: 16px;
}
.shadow-soft {
  box-shadow: 0px 64px 64px -48px rgba(15, 15, 15, 0.10);
}

/* BACK */
.btn-back {
  color: #E6E8EC !important;
  text-decoration: none !important;
  display: flex;
  align-items: center;
  gap: 10px;
}
.back-icon {
  display: inline-flex;
  width: 34px;
  height: 34px;
  border-radius: 12px;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(53, 57, 69, 0.9);
  background: rgba(255, 255, 255, 0.03);
  font-weight: 900;
}
.back-text {
  font-weight: 800;
}

/* BUTTONS */
.btn-round {
  border-radius: 12px;
  padding: 8px 14px;
}
.btn-action {
  font-weight: 800;
}
.btn-success-soft {
  font-weight: 900;
  box-shadow: 0 18px 40px rgba(34, 197, 94, 0.16);
}

/* SEARCH */
.dark-input {
  background: rgba(35, 38, 47, 0.72) !important;
  border: 1px solid rgba(53, 57, 69, 0.9) !important;
  color: #FCFCFD !important;
  border-radius: 14px !important;
  height: 40px;
}
.dark-input:focus {
  box-shadow: 0 0 0 0.2rem rgba(239, 185, 20, 0.15) !important;
  border-color: rgba(239, 185, 20, 0.55) !important;
}
.search {
  width: 320px;
}

/* CHIPS */
.chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.chip {
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid rgba(53, 57, 69, 0.9);
  background: rgba(255, 255, 255, 0.03);
  color: #E6E8EC;
  font-size: 12px;
  font-weight: 900;
  cursor: pointer;
  user-select: none;
  transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease;
}
.chip:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.05);
}
.chip.active {
  border-color: rgba(239, 185, 20, 0.55);
  background: rgba(239, 185, 20, 0.12);
  color: #EFB914;
}
.small-muted {
  color: #B1B5C3;
  font-size: 12px;
}
.strong {
  color: #E6E8EC;
  font-weight: 900;
}
.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

/* TABLE */
.table-head {
  padding: 10px 0 6px 0;
}
.th {
  color: #B1B5C3;
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.2px;
}
.sep {
  height: 1px;
  background: rgba(53, 57, 69, 0.85);
}

/* ROWS */
.row-item {
  padding: 12px 0;
  border-radius: 14px;
  transition: background 0.15s ease, transform 0.15s ease;
}
.row-item:hover {
  background: rgba(35, 38, 47, 0.72);
  transform: translateY(-1px);
}
.coin-img {
  border-radius: 10px;
  object-fit: cover;
}
.pill-badge {
  border-radius: 999px;
  padding: 7px 10px;
  font-weight: 900;
  letter-spacing: 0.2px;
}

/* COMMENT */
.comment-badge {
  padding: 8px 10px;
  border-radius: 12px;
  font-weight: 800;
  font-size: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(0, 0, 0, 0.18);
  color: #E6E8EC;
}
.c-warning {
  border-color: rgba(245, 158, 11, 0.25);
  background: rgba(245, 158, 11, 0.10);
  color: #fde68a;
}
.c-danger {
  border-color: rgba(239, 68, 68, 0.25);
  background: rgba(239, 68, 68, 0.10);
  color: #fecaca;
}
.c-primary {
  border-color: rgba(59, 130, 246, 0.25);
  background: rgba(59, 130, 246, 0.10);
  color: #bfdbfe;
}
.c-success {
  border-color: rgba(34, 197, 94, 0.25);
  background: rgba(34, 197, 94, 0.10);
  color: #bbf7d0;
}
.c-muted {
  border-color: rgba(177, 181, 195, 0.20);
  background: rgba(177, 181, 195, 0.06);
  color: #B1B5C3;
}

/* MOBILE CARD */
.card-item {
  border-radius: 16px;
  border: 1px solid rgba(53, 57, 69, 0.85);
  background: rgba(35, 38, 47, 0.55);
  padding: 14px;
}

/* LOADING */
.loading-box {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 26px 0;
  color: #B1B5C3;
  font-weight: 800;
}
.spinner {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid rgba(177, 181, 195, 0.35);
  border-top-color: rgba(239, 185, 20, 0.75);
  animation: spin 0.8s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* EMPTY */
.empty {
  margin-top: 10px;
  text-align: center;
  padding: 28px;
  border: 1px dashed rgba(177, 181, 195, 0.35);
  border-radius: 16px;
  background: rgba(24, 25, 29, 0.35);
}
.empty-icon {
  font-size: 34px;
  margin-bottom: 8px;
}
.empty-title {
  color: #FCFCFD;
  font-weight: 900;
  margin-bottom: 4px;
}
.empty-subtitle {
  color: #B1B5C3;
  font-size: 13px;
}

/* MODAL DARK */
.modal-head :deep(.modal-title) {
  font-weight: 900;
}
.modal-body-dark {
  background: rgba(24, 25, 29, 0.98);
  color: #E6E8EC;
}
.modal-head {
  background: rgba(24, 25, 29, 0.98);
  border-bottom: 1px solid rgba(53, 57, 69, 0.85);
  color: #E6E8EC;
}
.modal-foot {
  background: rgba(24, 25, 29, 0.98);
  border-top: 1px solid rgba(53, 57, 69, 0.85);
}
.field-label {
  color: #E6E8EC;
  font-weight: 900;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.2px;
}
.area {
  min-height: 110px;
}
.dark-file :deep(.custom-file-label) {
  background: rgba(35, 38, 47, 0.72) !important;
  border: 1px solid rgba(53, 57, 69, 0.9) !important;
  color: #E6E8EC !important;
  border-radius: 14px !important;
}
.dark-file :deep(.custom-file-input:focus ~ .custom-file-label) {
  box-shadow: 0 0 0 0.2rem rgba(239, 185, 20, 0.15) !important;
  border-color: rgba(239, 185, 20, 0.55) !important;
}

/* ✅ Quantity wrapping fix (desktop + mobile) */
.qty-wrap {
  max-width: 100%;
  white-space: normal;
  word-break: break-all;
  line-height: 1.2;
}
.qty-wrap-inline {
  display: inline-block;
  max-width: 100%;
  word-break: break-all;
  line-height: 1.2;
}

/* RESPONSIVE */
@media (max-width: 767px) {
  .help-pill {
    width: 100%;
    justify-content: space-between;
  }
  .help-muted {
    max-width: 180px;
  }
  .search {
    width: 100%;
  }
}
</style>
