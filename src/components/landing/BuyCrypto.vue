<template>
  <b-container fluid class="buy-page">
    <b-row class="p-0 m-0 px-5">
      <!-- Header -->
      <b-col lg="12" class="m-0 p-0 py-5">
        <b-row class="m-0 p-0 align-items-center">
          <b-col lg="5">
            <div class="d-flex align-items-center">
              <div class="title-badge mr-3">
                <b-icon icon="cash-coin" font-scale="1.25"></b-icon>
              </div>
              <div>
                <h5 class="crypto-main-title mb-1">
                  {{ buyForm.exType === "BUY" ? "Купить криптовалюту" : "Продать криптовалюту" }}
                </h5>
                <small class="header-sub">
                  {{ buyForm.exType === "SELL" ? "Вывод на банковский счет — быстро и безопасно" : "Быстро, безопасно и прозрачно" }}
                </small>
              </div>
            </div>
          </b-col>

          <b-col lg="7" class="text-right pt-2 pt-lg-0">
            <span class="payton-desc">
              {{ buyForm.exType === "SELL" ? "Как продать криптовалюту и вывести на банк" : "Как продать криптовалюту на Payton" }}
            </span>
            <a class="no-style payton-link ml-1" href="javascript:void(0)">
              Узнайте сейчас
            </a>
            <span class="ml-1">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M8.16074 6.49408C7.83531 6.81951 7.83531 7.34715 8.16074 7.67259L10.4882 10L8.16074 12.3274C7.83531 12.6528 7.83531 13.1805 8.16074 13.5059C8.48618 13.8314 9.01382 13.8314 9.33926 13.5059L12.2559 10.5893C12.5814 10.2638 12.5814 9.73618 12.2559 9.41074L9.33926 6.49408C9.01382 6.16864 8.48618 6.16864 8.16074 6.49408Z"
                  fill="#E6E8EC"
                />
              </svg>
            </span>
          </b-col>
        </b-row>
      </b-col>

      <!-- Left: Steps -->
      <b-col lg="4">
        <div class="step-out">
          <div class="step-item" :class="{ 'step-item-active': step === 0 || step > 0 }">
            <div v-if="step == 0" class="d-inline-block step-number text-center">
              <span class="d-inline-block">1</span>
            </div>
            <div class="d-inline-block" v-if="step >= 1">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="16" fill="#58BD7D" />
                <path d="M12 16L14.6667 18.6666L20 13.3333" stroke="#FCFCFD" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="d-inline-block ml-4 step-name">Выбор</div>
          </div>

          <div style="margin-left: 18px;">
            <div class="d-inline-block step-item-step"></div>
          </div>

          <div class="step-item" :class="{ 'step-item-active': step >= 1 && step < 3 }">
            <div class="d-inline-block" v-if="(step >= 1 && isFormComplete) || step == 3">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="16" fill="#58BD7D" />
                <path d="M12 16L14.6667 18.6666L20 13.3333" stroke="#FCFCFD" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div v-else class="d-inline-block step-number text-center">
              <span class="d-inline-block">2</span>
            </div>
            <div class="d-inline-block ml-4 step-name">Заполнение</div>
          </div>

          <div style="margin-left: 18px;">
            <div class="d-inline-block step-item-step"></div>
          </div>

          <div class="step-item" :class="{ 'step-item-active': step == 3 }">
            <div v-if="step < 3" class="d-inline-block step-number text-center">
              <span class="d-inline-block">3</span>
            </div>
            <div class="d-inline-block" v-else>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="16" fill="#58BD7D" />
                <path d="M12 16L14.6667 18.6666L20 13.3333" stroke="#FCFCFD" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </div>
            <div class="d-inline-block ml-4 step-name">Подтверждение</div>
          </div>

          <!-- Small helper card -->
          <div class="help-card mt-4">
            <div class="d-flex align-items-start">
              <div class="help-ic mr-2">
                <b-icon icon="shield-lock" font-scale="1.1"></b-icon>
              </div>
              <div class="min-w-0">
                <div class="help-title">Подсказка</div>
                <small class="help-text">
                  <span v-if="buyForm.exType === 'SELL'">
                    Укажите количество монет, валюту, сеть, выберите банковский счет и вставьте токен. Реквизиты брокера появятся рядом.
                  </span>
                  <span v-else>
                    Заполните сумму, валюту, сеть и цифровой кошелек. Если что-то пропущено — покажем аккуратную подсказку.
                  </span>
                </small>
              </div>
            </div>
          </div>
        </div>
      </b-col>

      <!-- Right: Step 0 - coin list -->
      <b-col lg="8" class="m-0 p-4 right-out" v-if="step == 0">
        <b-row class="m-0 p-0">
          <b-col lg="12" class="pb-3 d-flex justify-content-between align-items-center">
            <h5 class="crypto-action-title mb-0">Выберите криптовалюту</h5>

            <div class="coin-search">
              <b-input-group size="sm" class="coin-search-inp">
                <b-input-group-prepend>
                  <b-input-group-text class="bg-transparent border-0">
                    <b-icon icon="search"></b-icon>
                  </b-input-group-text>
                </b-input-group-prepend>
                <b-form-input v-model="coinFilter" placeholder="Поиск по монетам..." class="bg-transparent border-0" />
                <b-input-group-append>
                  <b-button size="sm" variant="link" class="text-muted" :disabled="!coinFilter" @click="coinFilter = ''">
                    <b-icon icon="x"></b-icon>
                  </b-button>
                </b-input-group-append>
              </b-input-group>
            </div>
          </b-col>
        </b-row>

        <b-row class="m-0 p-0">
          <b-col lg="1"><span class="list-header-text">#</span></b-col>
          <b-col lg="5"><span class="list-header-text">Имя</span></b-col>
          <b-col lg="3"><span class="list-header-text">Цена</span></b-col>
          <b-col lg="3"><span class="list-header-text">24ч</span></b-col>
        </b-row>

        <div class="list-sep my-3"></div>

        <b-row class="m-0 p-0 mb-3 crypto-row pt-3 pb-2" v-for="(c, ci) in filteredCoins" :key="ci" @click="buyCrypto(1, c)">
          <b-col lg="1"><span class="list-text-number">{{ ci + 1 }}</span></b-col>
          <b-col lg="5">
            <div class="d-flex align-items-center">
              <div class="coin-ic mr-3">
                <img :src="c.image" width="32" height="32" class="rounded" />
              </div>
              <div class="min-w-0">
                <div class="d-flex align-items-center">
                  <span class="list-text-crypto mr-2 text-truncate">{{ c.id }}</span>
                  <span class="list-text-code text-uppercase">{{ c.symbol }}</span>
                </div>
                <small class="text-muted">Рыночная капитализация: #{{ c.market_cap_rank || "-" }}</small>
              </div>
            </div>
          </b-col>
          <b-col lg="3">
            <span class="list-text-price">${{ c.current_price }}</span>
          </b-col>
          <b-col lg="3">
            <span class="list-text-percentage" :class="{ 'pct-up': (c.price_change_percentage_24h || 0) >= 0, 'pct-down': (c.price_change_percentage_24h || 0) < 0 }">
              {{ c.price_change_percentage_24h }}%
            </span>
          </b-col>
        </b-row>
      </b-col>

      <!-- Right: Success -->
      <b-col lg="8" class="m-0 p-4 right-out" v-if="step == 3">
        <b-row class="p-0 m-0">
          <b-col lg="12" class="m-0 p-0 pt-1 text-left" @click="buyCrypto(0)">
            <svg width="24" style="cursor: pointer;" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.90906 7.76521C9.50324 7.3906 8.87058 7.4159 8.49597 7.82172L5.2652 11.3217C4.9116 11.7047 4.9116 12.2952 5.26519 12.6782L8.49597 16.1783C8.87057 16.5841 9.50323 16.6094 9.90905 16.2348C10.3149 15.8602 10.3402 15.2276 9.96558 14.8217L8.28397 13L18 13C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11L8.284 11L9.96557 9.17829C10.3402 8.77247 10.3149 8.13981 9.90906 7.76521Z"
                fill="#777E91"
              />
            </svg>
          </b-col>
        </b-row>

        <div class="success-wrap text-center mt-2">
          <div class="success-ic mb-3">
            <b-icon icon="check2-circle" font-scale="2"></b-icon>
          </div>
          <h5 class="crypto-action-title mb-2">Операция прошла успешно</h5>
          <div class="text-muted mb-4">Проверьте брокерскую книгу для деталей</div>
        </div>

        <BankInfo v-if="buyForm.exType == 'BUY'" :items="items" />
      </b-col>

      <!-- Right: Step 1/2 - form -->
      <b-col lg="8" class="m-0 p-4 right-out" v-if="step >= 1 && step < 3">
        <b-row class="p-0 m-0">
          <b-col lg="12" class="m-0 p-0 pt-1 text-left" @click="buyCrypto(0)">
            <svg width="24" style="cursor: pointer;" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M9.90906 7.76521C9.50324 7.3906 8.87058 7.4159 8.49597 7.82172L5.2652 11.3217C4.9116 11.7047 4.9116 12.2952 5.26519 12.6782L8.49597 16.1783C8.87057 16.5841 9.50323 16.6094 9.90905 16.2348C10.3149 15.8602 10.3402 15.2276 9.96558 14.8217L8.28397 13L18 13C18.5523 13 19 12.5523 19 12C19 11.4477 18.5523 11 18 11L8.284 11L9.96557 9.17829C10.3402 8.77247 10.3149 8.13981 9.90906 7.76521Z"
                fill="#777E91"
              />
            </svg>
          </b-col>
        </b-row>

        <b-row class="m-0 p-0">
          <b-col lg="12">
            <h5 class="crypto-action-title d-inline-block w-100 text-center mb-4">
              {{ buyForm.exType === "SELL" ? "Заполните форму продажи" : "Заполните форму" }}
            </h5>
          </b-col>
        </b-row>

        <!-- Selected coin card -->
        <div class="coin-card mb-4">
          <b-row class="m-0 p-0 align-items-center">
            <b-col lg="8" class="p-0">
              <div class="d-flex align-items-center">
                <div class="coin-ic mr-3">
                  <img :src="selectedCoin.image" width="38" height="38" class="rounded" />
                </div>
                <div class="min-w-0">
                  <div class="d-flex align-items-center">
                    <span class="list-text-crypto mr-2 text-truncate">{{ selectedCoin.id }}</span>
                    <span class="list-text-code text-uppercase">{{ selectedCoin.symbol }}</span>
                  </div>
                  <small class="text-muted">Текущая цена: ${{ selectedCoin.current_price }}</small>
                </div>
              </div>
            </b-col>
            <b-col lg="4" class="p-0 text-right">
              <span class="list-text-percentage" :class="{ 'pct-up': (selectedCoin.price_change_percentage_24h || 0) >= 0, 'pct-down': (selectedCoin.price_change_percentage_24h || 0) < 0 }">
                24ч: {{ selectedCoin.price_change_percentage_24h }}%
              </span>
            </b-col>
          </b-row>
        </div>

        <!-- 🚨 Limit banner -->
        <transition name="fade">
          <div v-if="isOverMonthlyLimit" class="limit-banner mb-3">
            <b-icon icon="exclamation-triangle" class="mr-2"></b-icon>
            Превышен лимит операции. Ваш месячный лимит — <strong>1 000 USD</strong>. Уменьшите сумму и попробуйте снова.
          </div>
        </transition>

        <!-- Form inputs -->
        <b-row class="m-0 p-0">
          <!-- Amount -->
          <b-col lg="3" class="m-0 p-0">
            <label for="buySum" class="reg-label">
              {{ buyForm.exType === "SELL" ? "Количество монет" : "Сумма" }}
            </label>

            <div class="field-wrap" :class="{ 'field-error': showErrors && !isAmountValid }">
              <input
                type="number"
                id="buySum"
                class="reg-input w-100 p-2"
                step="any"
                required
                v-model.number="buyForm.buyAmount"
                @input="onAnyInput()"
              />
              <div class="field-hint" v-if="showErrors && !isAmountValid">
                <b-icon icon="exclamation-circle" class="mr-1"></b-icon>
                {{ buyForm.exType === "SELL" ? "Введите количество больше 0" : "Введите сумму больше 0" }}
              </div>
            </div>

            <small v-if="buyForm.exType === 'SELL'" class="muted-mini d-inline-block mt-2">
              Примерно: <span class="text-strong">${{ approxUsdFromToken }}</span> по текущей цене
            </small>
          </b-col>

          <!-- Currency -->
          <b-col lg="3" class="m-0 p-0 pl-2 pt-1">
            <label class="reg-label">Валюта</label>

            <div class="field-wrap" :class="{ 'field-error': showErrors && !isCurrencyValid }">
              <select class="form-control select-dark" v-model="buyForm.currency" @change="onAnyInput()">
                <option value="USD">USD - Доллар США</option>
              </select>
              <div class="field-hint" v-if="showErrors && !isCurrencyValid">
                <b-icon icon="exclamation-circle" class="mr-1"></b-icon>
                Выберите валюту
              </div>
            </div>
          </b-col>

          <!-- ✅ Network -->
          <b-col lg="3" class="m-0 p-0 pl-2 pt-1">
            <label class="reg-label">Сеть</label>

            <div class="field-wrap" :class="{ 'field-error': showErrors && !isNetworkValid }">
              <select class="form-control select-dark" v-model="buyForm.network" @change="onAnyInput()">
                <option value="" disabled>Выберите сеть</option>
                <option value="ERC20">Ethereum (ERC-20)</option>
                <option value="TRC20">TRON (TRC-20)</option>
                <option value="BEP20">Binance Smart Chain (BEP-20)</option>
                <option value="SOL">Solana</option>
                <option value="AVAX">Avalanche</option>
                <option value="POLYGON">Polygon</option>
                <option value="ARBITRUM">Arbitrum</option>
              </select>

              <div class="field-hint" v-if="showErrors && !isNetworkValid">
                <b-icon icon="exclamation-circle" class="mr-1"></b-icon>
                Выберите сеть
              </div>
            </div>
          </b-col>

          <!-- Wallet / Bank -->
          <b-col lg="3" class="m-0 p-0 pt-1 pl-2 text-right">
            <template v-if="buyForm.exType === 'BUY'">
              <label class="reg-label">Цифровой кошелек</label>

              <div class="field-wrap" :class="{ 'field-error': showErrors && !isWalletValid }">
                <select class="form-control select-dark" v-model.number="buyForm.digitalWalletId" @change="onAnyInput()">
                  <option :value="0" disabled>Выберите кошелек</option>
                  <option v-for="wallet in wallets" :key="wallet.digitalWalletId" :value="wallet.digitalWalletId">
                    {{ wallet.walletName }} — {{ wallet.walletHash }}
                  </option>
                </select>
                <div class="field-hint" v-if="showErrors && !isWalletValid">
                  <b-icon icon="exclamation-circle" class="mr-1"></b-icon>
                  Выберите цифровой кошелек
                </div>
              </div>
            </template>

            <template v-else>
              <label class="reg-label">Банковский счет</label>

              <div class="field-wrap" :class="{ 'field-error': showErrors && !isBankAccountValid }">
                <select class="form-control select-dark" v-model.number="buyForm.bankAccountId" @change="onAnyInput()">
                  <option :value="0" disabled>Выберите счет</option>
                  <option v-for="acc in bankAccounts" :key="acc.digitalWalletId" :value="acc.digitalWalletId">
                    {{ acc.walletName }} — {{ acc.bankAccount }}
                  </option>
                </select>

                <div class="field-hint" v-if="showErrors && !isBankAccountValid">
                  <b-icon icon="exclamation-circle" class="mr-1"></b-icon>
                  Выберите банковский счет
                </div>
              </div>
            </template>
          </b-col>
        </b-row>

        <!-- SELL: token + broker wallet info -->
        <b-row v-if="buyForm.exType === 'SELL'" class="m-0 p-0 mt-3">
          <b-col lg="6" class="m-0 p-0 pr-2 text-left">
            <label class="reg-label">Токен транзакции</label>

            <div class="field-wrap" :class="{ 'field-error': showErrors && !isTokenValid }">
              <input
                type="text"
                class="reg-input w-100 p-2"
                placeholder="Например: TXN-8F2A-19BC..."
                v-model.trim="buyForm.transactionId"
                @input="onAnyInput()"
              />
              <div class="field-hint" v-if="showErrors && !isTokenValid">
                <b-icon icon="exclamation-circle" class="mr-1"></b-icon>
                Введите токен транзакции
              </div>
            </div>

            <div class="mt-2 d-flex">
              <b-button size="sm" variant="outline-light" class="btn-soft mr-2" @click="copyText(buyForm.transactionId || '')">
                <b-icon icon="clipboard-check" class="mr-1"></b-icon> Копировать токен
              </b-button>
            </div>
          </b-col>

          <b-col lg="6" class="m-0 p-0 pl-2 text-left">
            <div class="broker-mini-card">
              <div class="d-flex align-items-center justify-content-between">
                <div class="d-flex align-items-center">
                  <div class="broker-ic mr-2">
                    <b-icon icon="wallet2" font-scale="1.1"></b-icon>
                  </div>
                  <div>
                    <div class="broker-title">Кошелек брокера</div>
                    <small class="broker-sub">Куда отправить монеты</small>
                  </div>
                </div>
                <span class="broker-badge">
                  <b-icon icon="shield-check" class="mr-1"></b-icon> Проверено
                </span>
              </div>

              <div class="broker-wallet-box mt-3">
                <div class="broker-k">Адрес</div>
                <div class="broker-v mono text-truncate">
                  {{ brokerInfo.walletHash || "—" }}
                </div>

                <div class="d-flex align-items-center justify-content-between mt-2">
                  <small class="muted-mini">
                    Комментарий: <span class="mono">{{ buyForm.transactionId || "—" }}</span>
                  </small>
                  <b-button size="sm" variant="outline-light" class="btn-soft" @click="copyText(brokerInfo.walletHash || '')" :disabled="!brokerInfo.walletHash">
                    <b-icon icon="clipboard" class="mr-1"></b-icon> Копировать
                  </b-button>
                </div>
              </div>

              <div class="broker-mini-grid mt-3">
                <div class="broker-mini-item">
                  <div class="broker-k">Получатель</div>
                  <div class="broker-v">{{ brokerInfo.name || "Payton Broker" }}</div>
                </div>
                <div class="broker-mini-item">
                  <div class="broker-k">Сеть</div>
                  <div class="broker-v">{{ networkLabel }}</div>
                </div>
              </div>
            </div>
          </b-col>
        </b-row>

        <!-- Summary -->
        <div class="summary-card mt-4">
          <b-row class="m-0 p-0">
            <b-col lg="6" class="m-0 p-0">
              <div class="sum-big">
                <!-- ✅ SELL: net = sum - fee -->
                <template v-if="buyForm.exType === 'SELL'">
                  {{ formattedUsdNetSell }}
                </template>
                <!-- ✅ BUY: show coin qty -->
                <template v-else>
                  {{ formattedCoinAmount }}
                </template>
              </div>

              <div class="sum-sub text-muted">Вы получите (примерно)</div>
            </b-col>

            <b-col lg="6" class="m-0 p-0 text-right">
              <div class="sum-big text-uppercase">{{ selectedCoin.symbol }}</div>
              <div class="sum-sub text-muted">Тикер</div>
            </b-col>
          </b-row>

          <div class="list-sep my-3"></div>

          <b-row class="m-0 p-0 mt-1">
            <b-col lg="6" class="m-0 p-0">
              <span class="info-left">{{ buyForm.exType === "SELL" ? "Количество" : "Сумма" }}</span>
            </b-col>
            <b-col lg="6" class="m-0 p-0 text-right">
              <span class="coin-sum">
                {{ buyForm.buyAmount || 0 }} {{ buyForm.exType === "SELL" ? (selectedCoin.symbol || "") : "USD" }}
              </span>
            </b-col>
          </b-row>

          <!-- Service fee -->
          <b-row class="m-0 p-0 mt-2">
            <b-col lg="6" class="m-0 p-0">
              <span class="info-left">Комиссия ({{ commissionPercentText }})</span>
            </b-col>
            <b-col lg="6" class="m-0 p-0 text-right">
              <span class="coin-sum">{{ serviceFeeText }}</span>
            </b-col>
          </b-row>

          <!-- ✅ BUY only: total -->
          <b-row v-if="buyForm.exType === 'BUY'" class="m-0 p-0 mt-2">
            <b-col lg="6" class="m-0 p-0">
              <span class="info-left">Всего</span>
            </b-col>
            <b-col lg="6" class="m-0 p-0 text-right">
              <span class="coin-sum">{{ finalSum }}</span>
            </b-col>
          </b-row>
        </div>

        <!-- Bottom actions -->
        <b-row class="m-0 p-0 mt-4 align-items-center">
          <b-col lg="4" class="m-0 p-0">
            <div class="py-2 px-3 cancel-btn text-center" style="width: 120px;">
              <span class="cancel-btn-text">
                <a href="/#/buy" class="no-style">Отмена</a>
              </span>
            </div>
          </b-col>

          <b-col lg="4" class="m-0 p-0 text-center">
            <transition name="fade">
              <div v-if="showErrors && !isFormComplete" class="inline-error">
                <b-icon icon="exclamation-triangle" class="mr-2"></b-icon>
                <span v-if="buyForm.exType === 'SELL'">Заполните все поля: количество, валюта, сеть, банковский счет и токен</span>
                <span v-else>Заполните все поля: сумма, валюта, сеть и кошелек</span>
              </div>
            </transition>
          </b-col>

          <b-col lg="4" class="m-0 p-0 text-right">
            <div class="py-2 px-3 reg-btn text-center" :class="{ 'reg-btn-disabled': !isFormComplete || isOverMonthlyLimit }" @click="createOrder()">
              <span class="login-btn-text">
                <a href="javascript:void(0)" class="no-style">Я понял, продолжай</a>
              </span>
            </div>
          </b-col>
        </b-row>
      </b-col>
    </b-row>
  </b-container>
</template>

<script>
import axios from "axios";
import { apiDomain, getHeader } from "@/config/config";
import BankInfo from "@/components/landing/BankInfo";

export default {
  name: "BuyCrypto",
  components: { BankInfo },
  data() {
    return {
      step: 0,
      coins: [],
      selectedCoin: {},
      coinFilter: "",
      showErrors: false,

      buyForm: {
        buyAmount: 0,
        transactionDoc: null,
        digitalWalletId: 0,
        bankAccountId: 0,
        transactionId: "",
        buyCount: 0,
        exType: "",
        currency: "USD",
        network: "", // ✅ NEW
      },

      items: [],
      wallets: [],
      balances: [],
      bankAccounts: [],

      brokerInfo: {
        name: "Payton Broker",
        walletHash: "BROKER-WALLET-WILL-BE-FILLED-BY-API",
        network: "", // optional mirror
      },
      commissions: [],
      monthlyLimitUsd: 1000,
    };
  },

  computed: {
    filteredCoins() {
      const q = (this.coinFilter || "").toLowerCase().trim();
      if (!q) return this.coins;
      return this.coins.filter((c) => {
        const id = (c.id || "").toLowerCase();
        const sym = (c.symbol || "").toLowerCase();
        return id.includes(q) || sym.includes(q);
      });
    },

    isAmountValid() {
      return Number(this.buyForm.buyAmount) > 0;
    },
    isCurrencyValid() {
      return !!this.buyForm.currency;
    },
    isNetworkValid() {
      return (this.buyForm.network || "").trim().length > 0;
    },

    isWalletValid() {
      return Number(this.buyForm.digitalWalletId) !== 0;
    },
    isBankAccountValid() {
      return Number(this.buyForm.bankAccountId) !== 0;
    },
    isTokenValid() {
      return (this.buyForm.transactionId || "").trim().length > 0;
    },

    isFormComplete() {
      if (this.buyForm.exType === "SELL") {
        return this.isAmountValid && this.isCurrencyValid && this.isNetworkValid && this.isBankAccountValid && this.isTokenValid;
      }
      return this.isAmountValid && this.isCurrencyValid && this.isNetworkValid && this.isWalletValid;
    },

    networkLabel() {
      const v = (this.buyForm.network || "").trim();
      const map = {
        ERC20: "Ethereum (ERC-20)",
        TRC20: "TRON (TRC-20)",
        BEP20: "Binance Smart Chain (BEP-20)",
        SOL: "Solana",
        AVAX: "Avalanche",
        POLYGON: "Polygon",
        ARBITRUM: "Arbitrum",
      };
      return map[v] || "—";
    },

    // USD base for commission lookup
    baseUsdAmount() {
      if (this.buyForm.exType === "SELL") {
        const tokenQty = Number(this.buyForm.buyAmount) || 0;
        const price = Number(this.selectedCoin.current_price) || 0;
        return tokenQty * price;
      }
      return Number(this.buyForm.buyAmount) || 0;
    },

    // Find tier + convert to decimal fraction
    commissionPercentDecimal() {
      const usd = this.baseUsdAmount;
      const list = Array.isArray(this.commissions) ? this.commissions : [];
      if (!list.length || !usd) return 0;

      const sorted = [...list].sort((a, b) => Number(a.fromAmount) - Number(b.fromAmount));
      const match = sorted.find((r) => usd >= Number(r.fromAmount) && usd <= Number(r.toAmount));
      const picked = match || sorted[sorted.length - 1];

      const raw = Number(picked.percent) || 0;
      if (raw <= 0) return 0;

      // raw is like 0.15 meaning 0.15% -> decimal = 0.0015
      return raw / 100;
    },

    commissionPercentText() {
      const p = this.commissionPercentDecimal || 0;
      const percent = p * 100;
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(percent) + "%";
    },

    serviceFeeValueUsd() {
      return (this.baseUsdAmount || 0) * (this.commissionPercentDecimal || 0);
    },

    serviceFeeText() {
      const fee = this.serviceFeeValueUsd || 0;
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(fee) + " USD";
    },

    finalSum() {
      const total = (this.baseUsdAmount || 0) + (this.serviceFeeValueUsd || 0);
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(total) + " USD";
    },

    // BUY: user inputs USD -> show token qty
    formattedCoinAmount() {
      const amountUsd = Number(this.buyForm.buyAmount) || 0;
      const price = Number(this.selectedCoin.current_price) || 0;
      if (!amountUsd || !price) return "0";
      const coinQty = amountUsd / price;
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 8 }).format(coinQty);
    },

    // SELL helper (gross)
    approxUsdFromToken() {
      const usd = this.baseUsdAmount || 0;
      return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(usd);
    },

    // SELL: net = sum - service fee
    netSellUsd() {
      if (this.buyForm.exType !== "SELL") return 0;
      const usd = this.baseUsdAmount || 0;
      return Math.max(0, usd - (this.serviceFeeValueUsd || 0));
    },

    formattedUsdNetSell() {
      const v = this.netSellUsd || 0;
      return "$" + new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(v);
    },

    isOverMonthlyLimit() {
      const usd = this.baseUsdAmount || 0;
      return usd > Number(this.monthlyLimitUsd || 0);
    },
  },

  methods: {
    onAnyInput() {},

    copyText(text) {
      if (!text) return;
      try {
        navigator.clipboard.writeText(String(text));
        this.$bvToast.toast("Скопировано в буфер обмена.", {
          variant: "success",
          title: "Готово",
          autoHideDelay: 2500,
          toaster: "b-toaster-top-center",
          solid: true,
        });
      } catch (e) {
        this.$bvToast.toast("Не удалось скопировать.", {
          variant: "danger",
          title: "Ошибка",
          autoHideDelay: 3500,
          toaster: "b-toaster-top-center",
          solid: true,
        });
      }
    },

    createOrder() {
      this.showErrors = true;

      if (!this.selectedCoin.id) {
        this.$bvToast.toast("Сначала выберите криптовалюту.", {
          variant: "danger",
          title: "Ошибка",
          autoHideDelay: 4500,
          toaster: "b-toaster-top-center",
          solid: true,
        });
        return;
      }

      if (this.isOverMonthlyLimit) {
        this.$bvToast.toast("Превышен лимит операции. Ваш месячный лимит — 1 000 USD.", {
          variant: "danger",
          title: "Лимит",
          autoHideDelay: 5500,
          toaster: "b-toaster-top-center",
          solid: true,
        });
        return;
      }

      if (!this.isFormComplete) {
        this.$bvToast.toast(
          this.buyForm.exType === "SELL"
            ? "Заполните все обязательные поля: количество, валюта, сеть, банковский счет и токен."
            : "Заполните все обязательные поля: сумма, валюта, сеть и кошелек.",
          {
            variant: "danger",
            title: "Проверьте форму",
            autoHideDelay: 5000,
            toaster: "b-toaster-top-center",
            solid: true,
          }
        );
        return;
      }

      const payload = { ...this.buyForm };

      payload.coinId = this.selectedCoin.id;
      payload.perPrice = this.selectedCoin.current_price;

      if (payload.exType === "SELL") {
        payload.buyCount = Number(payload.buyAmount);
      } else {
        payload.buyCount = Number(payload.buyAmount) / Number(this.selectedCoin.current_price);
      }

      payload.coinSymbol = this.selectedCoin.symbol;
      payload.coinImage = this.selectedCoin.image;

      // fee info
      payload.serviceFeePercent = this.commissionPercentDecimal;
      payload.serviceFeeUsd = this.serviceFeeValueUsd;
      payload.baseUsdAmount = this.baseUsdAmount;

      // optional: mirror to broker info UI
      this.brokerInfo.network = payload.network;

      axios
        .post(apiDomain + "/exchange/create1", payload, { headers: getHeader() })
        .then((response) => {
          console.log("response:", response.data);

          this.$bvToast.toast("Заявка успешно создана.", {
            variant: "success",
            title: "Успешно",
            autoHideDelay: 4000,
            toaster: "b-toaster-top-center",
            solid: true,
          });

          this.items.push({
            name: payload.coinId,
            quantity: payload.buyCount,
            price: payload.perPrice,
          });

          this.step = 3;
          this.clearForm();
        })
        .catch((error) => {
          console.log("error:", error);
          this.$bvToast.toast("Не удалось создать заявку. Попробуйте позже.", {
            variant: "danger",
            title: "Ошибка",
            autoHideDelay: 5000,
            toaster: "b-toaster-top-center",
            solid: true,
          });
        });
    },

    buyCrypto(step, selected) {
      this.selectedCoin = selected || {};
      this.step = step;
      if (step === 1) this.showErrors = false;
    },

    async fetchCoins() {
      const endpoint = "https://api.coingecko.com/api/v3/coins/markets?x_cg_demo_api_key=CG-UhwnpGqWNHeMipRrQ8Wr5Yxr";
      const params = {
        vs_currency: "usd",
        days: 0,
        interval: "daily",
        order: "market_cap_desc",
        per_page: 100,
        page: 1,
        sparkline: false,
      };

      try {
        const response = await axios.get(endpoint, {
          params,
          headers: {
            "Content-Type": "application/json",
            "X-CoinGecko-Api-Key": "CG-UhwnpGqWNHeMipRrQ8Wr5Yxr",
          },
        });
        this.coins = response.data;
      } catch (error) {
        console.error("Error fetching coins:", error);
      }
    },

    clearForm() {
      this.buyForm = {
        buyAmount: 0,
        transactionDoc: null,
        buyCount: 0,
        exType: this.buyForm.exType,
        digitalWalletId: 0,
        bankAccountId: 0,
        transactionId: "",
        currency: "USD",
        network: "", // ✅ reset
      };
      this.showErrors = false;
    },

    fetchWallets() {
      axios
        .get(apiDomain + "/exchange/digitalwallet/list", { headers: getHeader() })
        .then((res) => {
          const all = Array.isArray(res.data) ? res.data : [];
          this.wallets = all.filter((w) => w.walletType === "Crypto");
          this.bankAccounts = all.filter((w) => w.walletType !== "Crypto");
        })
        .catch((e) => {
          console.error(e);
          this.$bvToast.toast("Не удалось загрузить список кошельков.", {
            variant: "danger",
            title: "Ошибка",
            autoHideDelay: 5000,
            toaster: "b-toaster-top-center",
            solid: true,
          });
        });
    },

    fetchBalances() {
      axios
        .get(apiDomain + "/exchange/wallet/list", { headers: getHeader() })
        .then((response) => {
          this.balances = Array.isArray(response.data) ? response.data : [];
        })
        .catch((error) => {
          console.error("Ошибка при загрузке кошельков!", error);
          this.$bvToast.toast("Не удалось загрузить балансы.", {
            variant: "danger",
            title: "Ошибка",
            autoHideDelay: 5000,
            toaster: "b-toaster-top-center",
            solid: true,
          });
        });
    },

    fetchIntervalOfCommissions() {
      axios
        .get(apiDomain + "/exchange/commission/list", { headers: getHeader() })
        .then((response) => {
          const data = Array.isArray(response.data) ? response.data : [];
          this.commissions = data;
        })
        .catch((error) => {
          console.error("Ошибка при загрузке интервалов комиссий!", error);
        });
    },
  },

  mounted() {
    this.fetchCoins();
    const exType = this.$route.params.exType;
    this.buyForm.exType = exType;
    this.fetchWallets();
    this.fetchBalances();
    this.fetchIntervalOfCommissions();
  },

  watch: {
    "$route.params.exType"(newType) {
      this.buyForm.exType = newType;
      this.buyForm.digitalWalletId = 0;
      this.buyForm.bankAccountId = 0;
      this.buyForm.transactionId = "";
      this.buyForm.network = ""; // ✅ reset on switch
      this.showErrors = false;
    },
  },
};
</script>

<style scoped>
/* your existing styles... */
.buy-page { padding-bottom: 24px; }
.title-badge{ width:44px;height:44px;border-radius:14px;display:inline-flex;align-items:center;justify-content:center;background:rgba(239,185,20,.08);border:1px solid rgba(239,185,20,.18);color:#efb914;}
.header-sub{ color:#9aa0ad;}
.help-card{ border-radius:16px;background:rgba(24,25,29,.6);border:1px solid rgba(119,126,144,.25);padding:14px;}
.help-ic{ width:34px;height:34px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;background:rgba(88,189,125,.1);border:1px solid rgba(88,189,125,.25);color:#58bd7d;}
.help-title{ color:#fcfcfd;font-weight:800;font-size:12px;letter-spacing:.04em;text-transform:uppercase;}
.help-text{ color:#b1b5c3;}
.right-out{ border-radius:16px;background:var(--Shade-2-30,#18191d);box-shadow:0px 64px 64px -48px rgba(15,15,15,.1);}
.coin-search{ width:320px;max-width:100%;}
.coin-search-inp{ border-radius:14px;border:1px solid rgba(119,126,144,.25);background:rgba(35,38,47,.4);overflow:hidden;}
.coin-search-inp :deep(input){ color:#fcfcfd;}
.coin-search-inp :deep(.input-group-text){ color:#b1b5c3;}
.crypto-row{ border-radius:16px;transition:transform .12s ease,background .12s ease,border .12s ease;border:1px solid rgba(119,126,144,.1);}
.crypto-row:hover{ cursor:pointer;transform:translateY(-1px);background:var(--Neutrals-2,#23262f);border:1px solid rgba(239,185,20,.22);}
.coin-card{ border-radius:16px;padding:14px 16px;background:rgba(35,38,47,.4);border:1px solid rgba(119,126,144,.18);}
.summary-card{ border-radius:16px;padding:14px 16px;background:rgba(35,38,47,.25);border:1px solid rgba(119,126,144,.18);}
.sum-big{ color:#fcfcfd;font-weight:800;font-size:22px;letter-spacing:-.02em;}
.sum-sub{ font-size:12px;}
.field-wrap{ position:relative;}
.field-hint{ margin-top:6px;font-size:12px;color:#ff6b6b;display:flex;align-items:center;}
.field-error :deep(input),
.field-error :deep(select),
.field-error input,
.field-error select{ border-color:rgba(255,107,107,.9)!important;box-shadow:0 0 0 3px rgba(255,107,107,.12);}
.select-dark{ background:transparent;border-radius:12px;border:2px solid var(--Neutrals-3,#353945);color:#fcfcfd;}
.select-dark option{ background:#18191d;color:#fcfcfd;}
.inline-error{ color:#ff6b6b;font-size:13px;font-weight:700;display:inline-flex;align-items:center;background:rgba(255,107,107,.08);border:1px solid rgba(255,107,107,.18);padding:8px 12px;border-radius:12px;}
.success-wrap{ padding:28px 10px 18px;}
.success-ic{ width:64px;height:64px;border-radius:22px;margin:0 auto;display:flex;align-items:center;justify-content:center;background:rgba(88,189,125,.1);border:1px solid rgba(88,189,125,.25);color:#58bd7d;}
.pct-up{ color:#58bd7d;}
.pct-down{ color:#ff6b6b;}
.fade-enter-active,.fade-leave-active{ transition:opacity .18s ease;}
.fade-enter,.fade-leave-to{ opacity:0;}
.cancel-btn{ border-radius:12px;border:2px solid var(--Neutrals-4,#777e90);transition:transform .12s ease,border-color .12s ease;}
.cancel-btn:hover{ transform:translateY(-1px);border-color:rgba(239,185,20,.35);}
.reg-btn{ border-radius:14px;background:rgba(239,185,20,.12);border:1px solid rgba(239,185,20,.35);cursor:pointer;transition:transform .12s ease,background .12s ease;}
.reg-btn:hover{ transform:translateY(-1px);background:rgba(239,185,20,.18);}
.reg-btn-disabled{ opacity:.55;cursor:not-allowed;filter:grayscale(.2);}
.list-sep{ height:1px;background:rgba(119,126,144,.25);}
.step-item-step{ width:1px;height:24px;border-right:1px dashed #777e90;}
.step-number{ width:33px;height:33px;padding:7px 10px;color:var(--Neutrals-4,#777e90);text-align:center;font-family:Inter;font-size:14px;font-weight:700;line-height:16px;border-radius:36px;border:2px solid var(--Neutrals-3,#353945);}
.step-name{ color:var(--Neutrals-4,#777e90);font-family:Inter;font-size:14px;font-weight:700;line-height:16px;}
.step-item-active .step-name{ color:#fcfcfd;}
.crypto-main-title{ color:var(--Neutrals-8,#fcfcfd);font-family:Inter;font-size:48px;font-weight:700;line-height:56px;letter-spacing:-.96px;}
.crypto-action-title{ color:var(--Neutrals-8,#fcfcfd);font-family:Inter;font-size:24px;font-weight:700;line-height:32px;}
.payton-desc{ color:var(--Neutrals-4,#777e90);font-family:Inter;font-size:12px;font-weight:500;line-height:20px;}
.payton-link{ color:var(--Neutrals-6,#e6e8ec);font-family:Inter;font-size:12px;font-weight:500;line-height:20px;}
.reg-label{ color:var(--Neutrals-5,#b1b5c3);font-family:Inter;font-size:12px;font-weight:700;line-height:12px;text-transform:uppercase;}
.reg-input{ color:var(--Neutrals-6,#e6e8ec);font-family:Inter;font-size:14px;font-weight:500;line-height:24px;appearance:none;background-color:transparent;border:none;outline:none;border-radius:12px;border:2px solid var(--Neutrals-3,#353945);}
.reg-input:focus{ border-color:rgba(239,185,20,.5);box-shadow:0 0 0 3px rgba(239,185,20,.12);}
.info-left{ color:var(--Neutrals-4,#777e90);font-family:Inter;font-size:16px;font-weight:400;line-height:24px;}
.coin-sum{ color:var(--Neutrals-8,#fcfcfd);text-align:right;font-family:Inter;font-size:16px;font-weight:500;line-height:24px;}
.cancel-btn-text{ color:var(--Neutrals-8,#fcfcfd);text-align:center;font-family:Inter;font-size:14px;font-weight:700;line-height:16px;}
.no-style{ text-decoration:none;}
.min-w-0{ min-width:0;}
.text-truncate{ overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.list-header-text{ color:#9aa0ad;font-weight:700;text-transform:uppercase;font-size:12px;letter-spacing:.04em;}
.list-text-number{ color:#b1b5c3;font-weight:700;}
.list-text-crypto{ color:#fcfcfd;font-weight:800;}
.list-text-code{ color:#777e90;font-weight:700;}
.list-text-price{ color:#fcfcfd;font-weight:800;}
.list-text-percentage{ font-weight:800;}
.coin-ic{ width:42px;height:42px;border-radius:16px;display:inline-flex;align-items:center;justify-content:center;background:rgba(35,38,47,.4);border:1px solid rgba(119,126,144,.18);}

.muted-mini { color:#9aa0ad; font-size:12px; }
.text-strong { color:#fcfcfd; font-weight:800; }
.mono{ font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace; }

.broker-mini-card{
  border-radius:16px;
  padding:14px;
  background:rgba(35,38,47,.42);
  border:1px solid rgba(239,185,20,.22);
  box-shadow:0px 18px 40px -28px rgba(239,185,20,.22);
}
.broker-ic{
  width:34px;height:34px;border-radius:12px;
  display:inline-flex;align-items:center;justify-content:center;
  background:rgba(239,185,20,.10);
  border:1px solid rgba(239,185,20,.22);
  color:#efb914;
}
.broker-title{ color:#fcfcfd;font-weight:800;font-size:13px;letter-spacing:.02em; }
.broker-sub{ color:#b1b5c3; }
.broker-badge{
  display:inline-flex;align-items:center;
  font-size:12px;font-weight:800;padding:6px 10px;border-radius:999px;
  color:#58bd7d;background:rgba(88,189,125,.10);border:1px solid rgba(88,189,125,.22);
}
.broker-wallet-box{
  padding:12px;
  border-radius:14px;
  border:1px solid rgba(119,126,144,.18);
  background:rgba(24,25,29,.55);
}
.broker-k{
  color:#9aa0ad;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px;
}
.broker-v{ color:#fcfcfd;font-weight:800;font-size:13px; }
.broker-mini-grid{
  display:grid;
  grid-template-columns: 1fr 1fr;
  gap:10px;
}
.broker-mini-item{
  padding:10px 12px;border-radius:14px;
  border:1px solid rgba(119,126,144,.18);
  background:rgba(24,25,29,.45);
}
.btn-soft{
  border-radius:12px;
  border:1px solid rgba(119,126,144,.25);
  background:rgba(24,25,29,.35);
}

.limit-banner{
  color:#ffdfdf;
  font-size:13px;
  font-weight:800;
  display:flex;
  align-items:center;
  background:rgba(255,107,107,.10);
  border:1px solid rgba(255,107,107,.22);
  padding:10px 12px;
  border-radius:14px;
}
</style>
