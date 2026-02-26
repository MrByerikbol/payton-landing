<template>
  <b-row class="p-0 m-0">
    <b-col lg="12" class="p-0 m-0">
      <b-row class="p-0 m-0">
        <b-col lg="12" class="m-0 p-0 text-center">
          <!-- ===== Beautiful container (same vibe as your policy page) ===== -->
          <div
            class="mx-auto my-5 p-4 p-md-5 rounded-4 text-white shadow-lg fees-wrap"
            style="max-width: 980px; text-align: left; line-height: 1.55;"
          >
            <!-- Header -->
            <div class="d-flex align-items-center mb-4" style="gap: 1.2rem;">
              <div
                class="rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0 head-icon"
                style="width:68px;height:68px;"
              >
                <!-- percent / fee icon -->
                <svg width="38" height="38" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M13.442 2.558a.625.625 0 0 1 0 .884l-10 10a.625.625 0 0 1-.884-.884l10-10a.625.625 0 0 1 .884 0z"/>
                  <path d="M5 4.5A1.5 1.5 0 1 1 2 4.5a1.5 1.5 0 0 1 3 0zm9 7A1.5 1.5 0 1 1 11 11.5a1.5 1.5 0 0 1 3 0z"/>
                </svg>
              </div>

              <div class="flex-grow-1">
                <h2 class="fw-bold mb-1 head-title">
                  Комиссия сервиса
                </h2>
                <div class="text-white-50" style="font-size:.95rem;">
                  Payton.kz · Размер комиссии зависит от объёма одной операции
                </div>
              </div>

              <div class="d-none d-md-flex align-items-center gap-10">
                <b-badge class="pill-badge" variant="light">
                  Прозрачные условия
                </b-badge>
              </div>
            </div>

            <!-- Intro -->
            <p class="mb-3">
              Ниже указаны <strong>ставки комиссии</strong> за проведение операции.
              Комиссия рассчитывается как <strong>Fee (%)</strong> от суммы одной операции.
            </p>

            <!-- Small callout -->
            <div class="info-callout mb-4">
              <div class="d-flex align-items-start">
                <div class="mr-2 mt-1">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zM8 7.2a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6zM7 13V8.6h2V13H7z"/>
                  </svg>
                </div>
                <div>
                  <div class="fw-bold">Как читать таблицу</div>
                  <div class="text-white-50" style="font-size: .95rem;">
                    <span class="mono">Fee (decimal)</span> — это та же комиссия в десятичном виде
                    (например, <span class="mono">0.0020</span> = <span class="mono">0.20%</span>).
                  </div>
                </div>
              </div>
            </div>

            <!-- Table card -->
            <div class="table-card">
              <div class="table-head d-flex align-items-center justify-content-between flex-wrap gap-10">
                <div class="d-flex align-items-center">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M14 2H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zM2 3h12v2H2V3zm0 3h12v7H2V6z"/>
                  </svg>
                  <div class="ml-2 fw-bold">Тарифы комиссии</div>
                </div>

                <div class="d-flex align-items-center gap-10">
                  <b-button
                    size="sm"
                    variant="outline-light"
                    class="mini-btn"
                    @click="copyJson"
                  >
                    <svg class="mr-1" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M10 1H3a2 2 0 0 0-2 2v8h1V3a1 1 0 0 1 1-1h7V1z"/>
                      <path d="M5 4h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
                    </svg>
                    Copy JSON
                  </b-button>

                  <b-button
                    size="sm"
                    variant="light"
                    class="mini-btn solid"
                    @click="toggleDecimals"
                  >
                    <svg class="mr-1" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M3 2h10v2H3V2zm0 5h10v2H3V7zm0 5h10v2H3v-2z"/>
                    </svg>
                    {{ showDecimal ? 'Скрыть decimal' : 'Показать decimal' }}
                  </b-button>
                </div>
              </div>

              <b-table
                responsive="md"
                borderless
                thead-class="thead-darkish"
                tbody-tr-class="row-soft"
                class="mb-0 fee-table"
                :items="tableItems"
                :fields="fields"
              >
                <!-- Volume -->
                <template #cell(volume)="d">
                  <div class="fw-bold">
                    {{ d.item.volume }}
                  </div>
                  <div class="text-white-50" style="font-size:.9rem;">
                    {{ d.item.segment }}
                  </div>
                </template>

                <!-- Fee % -->
                <template #cell(feePercent)="d">
                  <span class="fee-badge" :class="feeBadgeClass(d.item.feePercent)">
                    {{ d.item.feePercent }}
                  </span>
                </template>

                <!-- Fee decimal -->
                <template #cell(feeDecimal)="d">
                  <span v-if="showDecimal" class="mono fw-bold">
                    {{ d.item.feeDecimal }}
                  </span>
                  <span v-else class="text-white-50">—</span>
                </template>

                <!-- Comment -->
                <template #cell(comment)="d">
                  <div class="comment">
                    {{ d.item.comment }}
                  </div>
                </template>
              </b-table>
            </div>

            <!-- Bottom note -->
            <div class="mt-4 pt-3 border-top border-top-soft">
              <div class="d-flex align-items-start">
                <div class="mr-2 mt-1">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M8 1l6 3v3c0 4-2.5 7-6 8-3.5-1-6-4-6-8V4l6-3z"/>
                  </svg>
                </div>
                <div class="text-white-50" style="font-size:.95rem;">
                  Примечание: фактическая комиссия может отличаться в зависимости от продукта/канала проведения
                  операции и специальных условий. Актуальная ставка всегда отображается перед подтверждением операции.
                </div>
              </div>
            </div>

          </div>
          <!-- ===== end container ===== -->
        </b-col>
      </b-row>
    </b-col>
  </b-row>
</template>

<script>
export default {
  name: 'CommissionFees',
  data() {
    return {
      showDecimal: true,
      fields: [
        { key: 'volume', label: 'Объём одной операции', thStyle: { width: '32%' } },
        { key: 'feePercent', label: 'Fee, %', thStyle: { width: '14%' } },
        { key: 'feeDecimal', label: 'Fee (decimal)', thStyle: { width: '14%' } },
        { key: 'comment', label: 'Комментарий' }
      ],
      rows: [
        {
          volume: '≤ 1 000 USD',
          feePercent: '0.20%',
          feeDecimal: '0.0020',
          comment: 'Розничные клиенты, высокий операционный overhead',
          segment: 'Retail'
        },
        {
          volume: '1 001 – 10 000 USD',
          feePercent: '0.15%',
          feeDecimal: '0.0015',
          comment: 'Базовый массовый сегмент',
          segment: 'Mass market'
        },
        {
          volume: '10 001 – 100 000 USD',
          feePercent: '0.10%',
          feeDecimal: '0.0010',
          comment: 'Активные / semi-pro клиенты',
          segment: 'Active'
        },
        {
          volume: '> 100 000 USD',
          feePercent: '0.05%',
          feeDecimal: '0.0005',
          comment: 'Pro / HNWI / OTC-стиль',
          segment: 'Pro'
        }
      ]
    }
  },
  computed: {
    tableItems() {
      // Keep it simple, but you can sort or transform here later
      return this.rows
    }
  },
  methods: {
    toggleDecimals() {
      this.showDecimal = !this.showDecimal
    },

    feeBadgeClass(feePercent) {
      const v = String(feePercent || '').replace('%', '').trim()
      const num = Number(v)
      if (!Number.isFinite(num)) return 'fee-neutral'
      if (num >= 0.20) return 'fee-high'
      if (num >= 0.15) return 'fee-mid'
      if (num >= 0.10) return 'fee-low'
      return 'fee-ultra'
    },

    copyJson() {
      const payload = this.rows.map(r => ({
        volume: r.volume,
        fee_percent: r.feePercent,
        fee_decimal: r.feeDecimal,
        comment: r.comment
      }))

      const text = JSON.stringify(payload, null, 2)

      // Clipboard (safe fallback)
      if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          this.toast('JSON скопирован в буфер обмена.', 'Готово', 'success')
        }).catch(() => {
          this.fallbackCopy(text)
        })
      } else {
        this.fallbackCopy(text)
      }
    },

    fallbackCopy(text) {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.setAttribute('readonly', '')
        ta.style.position = 'absolute'
        ta.style.left = '-9999px'
        document.body.appendChild(ta)
        ta.select()
        document.execCommand('copy')
        document.body.removeChild(ta)
        this.toast('JSON скопирован в буфер обмена.', 'Готово', 'success')
      } catch (e) {
        this.toast('Не удалось скопировать. Скопируйте вручную.', 'Ошибка', 'danger')
      }
    },

    toast(msg, title, variant) {
      if (!this.$bvToast) return
      this.$bvToast.toast(msg, {
        title: title || 'Info',
        toaster: 'b-toaster-top-center',
        variant: variant || 'info',
        solid: true,
        autoHideDelay: 2500,
        appendToast: true
      })
    }
  },
  mounted() {
    document.title = 'Комиссия сервиса - Payton.kz'
  }
}
</script>

<style scoped>
/* ====== Main wrapper background like your policy page ====== */
.fees-wrap {
  background: rgba(0,0,0,0.86);
}

/* ====== Header icon gradient ====== */
.head-icon {
  background: linear-gradient(135deg, #0d6efd, #20c997);
  box-shadow: 0 8px 24px rgba(0,0,0,.35), inset 0 0 0 2px rgba(255,255,255,.15);
}

/* ====== Title ====== */
.head-title {
  letter-spacing: .3px;
  font-size: clamp(1.8rem, 2.1vw + 1rem, 2.5rem);
  line-height: 1.15;
}

.gap-10 { gap: 10px; }
.mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
}

/* ====== Small pill badge ====== */
.pill-badge {
  border-radius: 999px;
  padding: 8px 12px;
  font-weight: 900;
  letter-spacing: .2px;
}

/* ====== Info callout ====== */
.info-callout {
  border-radius: 16px;
  border: 1px solid rgba(255,255,255,0.12);
  background: linear-gradient(135deg, rgba(13,110,253,0.18), rgba(32,201,151,0.10));
  padding: 12px 14px;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

/* ====== Table card ====== */
.table-card {
  border-radius: 18px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.06);
  box-shadow: 0 14px 34px rgba(0,0,0,0.18);
  overflow: hidden;
}

.table-head {
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255,255,255,0.10);
  background: linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
}

.mini-btn {
  border-radius: 14px !important;
  font-weight: 900 !important;
  letter-spacing: .2px;
  padding: 7px 10px !important;
}
.mini-btn.solid {
  box-shadow: 0 12px 26px rgba(0,0,0,0.18);
}

/* ====== b-table look ====== */
.fee-table ::v-deep thead th {
  border: 0 !important;
  font-weight: 900 !important;
  color: rgba(255,255,255,0.86) !important;
  background: rgba(0,0,0,0.28) !important;
  padding: 12px 14px !important;
}

.fee-table ::v-deep tbody td {
  border-top: 1px solid rgba(255,255,255,0.08) !important;
  padding: 12px 14px !important;
  color: rgba(255,255,255,0.92) !important;
  vertical-align: top;
}

.row-soft ::v-deep td {
  background: rgba(255,255,255,0.03);
}
.row-soft:hover ::v-deep td {
  background: rgba(255,255,255,0.06);
}

/* ====== Fee badge ====== */
.fee-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 10px;
  border-radius: 999px;
  font-weight: 900;
  border: 1px solid rgba(255,255,255,0.14);
  min-width: 84px;
  box-shadow: 0 10px 20px rgba(0,0,0,0.18);
}
.fee-high  { background: rgba(239, 68, 68, 0.18); color: #fff; }
.fee-mid   { background: rgba(245, 158, 11, 0.20); color: #fff; }
.fee-low   { background: rgba(59, 130, 246, 0.18); color: #fff; }
.fee-ultra { background: rgba(34, 197, 94, 0.16); color: #fff; }
.fee-neutral { background: rgba(148, 163, 184, 0.14); color: #fff; }

.comment {
  color: rgba(255,255,255,0.78);
  font-weight: 700;
  line-height: 1.35;
}

/* ====== Divider ====== */
.border-top-soft {
  border-color: rgba(255,255,255,0.12) !important;
}

/* Mobile tweaks */
@media (max-width: 576px) {
  .fee-badge { min-width: 72px; padding: 6px 9px; }
}
</style>
