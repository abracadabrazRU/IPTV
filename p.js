function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, descriptor.key, descriptor);
    }
  }

  function _createClass(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    return Constructor;
  }

  function _defineProperty(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, {
        value: value,
        enumerable: true,
        configurable: true,
        writable: true
      });
    } else {
      obj[key] = value;
    }

    return obj;
  }

  function _unsupportedIterableToArray(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _arrayLikeToArray(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(o);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
  }

  function _arrayLikeToArray(arr, len) {
    if (len == null || len > arr.length) len = arr.length;

    for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];

    return arr2;
  }

  function _createForOfIteratorHelper(o, allowArrayLike) {
    var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];

    if (!it) {
      if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") {
        if (it) o = it;
        var i = 0;

        var F = function () {};

        return {
          s: F,
          n: function () {
            if (i >= o.length) return {
              done: true
            };
            return {
              done: false,
              value: o[i++]
            };
          },
          e: function (e) {
            throw e;
          },
          f: F
        };
      }

      throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }

    var normalCompletion = true,
        didErr = false,
        err;
    return {
      s: function () {
        it = it.call(o);
      },
      n: function () {
        var step = it.next();
        normalCompletion = step.done;
        return step;
      },
      e: function (e) {
        didErr = true;
        err = e;
      },
      f: function () {
        try {
          if (!normalCompletion && it.return != null) it.return();
        } finally {
          if (didErr) throw err;
        }
      }
    };
  }

  
  var Compat = {
    account: function account() {
      try {
        var a = Lampa.Storage.get('account', '{}');
        if (a && typeof a === 'object') return a;
        if (typeof a === 'string') {
          try { a = JSON.parse(a); } catch (e) { a = {}; }
          if (a && typeof a === 'object') return a;
        }
      } catch (e) {}
      return {};
    },
    array: function array(key) {
      try {
        var v = Lampa.Storage.get(key, '[]');
        if (Array.isArray(v)) return v;
        if (typeof v === 'string' && v) {
          try { v = JSON.parse(v); } catch (e) { return []; }
          if (Array.isArray(v)) return v;
        }
      } catch (e) {}
      return [];
    },
    object: function object(key) {
      try {
        var v = Lampa.Storage.get(key, '{}');
        if (v && typeof v === 'object') return v;
        if (typeof v === 'string' && v) {
          try { v = JSON.parse(v); } catch (e) { return {}; }
          if (v && typeof v === 'object') return v;
        }
      } catch (e) {}
      return {};
    },
    iptvEnabled: function iptvEnabled() {
      return !(window.lampa_settings && window.lampa_settings.iptv === false);
    },
    logged: function logged() {
      try {
        if (Lampa.Account && typeof Lampa.Account.logged === 'function') return Lampa.Account.logged();
      } catch (e) {}
      return true;
    },
    premium: function premium() {
      try {
        if (Lampa.Account && typeof Lampa.Account.hasPremium === 'function') return Lampa.Account.hasPremium();
      } catch (e) {}
      return false;
    },
    showPremium: function showPremium() {
      try {
        if (Lampa.Account && typeof Lampa.Account.showCubPremium === 'function') Lampa.Account.showCubPremium();
      } catch (e) {}
    },
    set: function set(key, value) {
      try { Lampa.Storage.set(key, value); } catch (e) {}
    },
    noty: function noty(message) {
      try {
        if (Lampa.Noty && typeof Lampa.Noty.show === 'function') Lampa.Noty.show(message);
        else console.log('IPTV:', message);
      } catch (e) { console.log('IPTV:', message); }
    },
    field: function field(key, def) {
      try {
        if (Lampa.Storage && typeof Lampa.Storage.field === 'function') return Lampa.Storage.field(key, def);
      } catch (e) {}
      try {
        var v = Lampa.Storage.get(key, def);
        return v === undefined ? def : v;
      } catch (e) { return def; }
    },
    isTV: function isTV() {
      try {
        if (Lampa.Platform) {
          if (typeof Lampa.Platform.screen === 'function' && Lampa.Platform.screen() === 'tv') return true;
          if (typeof Lampa.Platform.is === 'function' && Lampa.Platform.is('tv')) return true;
        }
      } catch (e) {}
      return /Tizen|Web0S|WebOS|SMART-TV|SmartTV|Android ?TV|Apple ?TV|CrKey|HbbTV|NETTV|VESTEL/i.test(navigator.userAgent || '');
    },
    ver: function ver() {
      try {
        return Lampa.Manifest && Lampa.Manifest.app_digital ? Lampa.Manifest.app_digital : 0;
      } catch (e) { return 0; }
    },
    parental: function parental(success, fail) {
      try {
        if (Lampa.ParentalControl && typeof Lampa.ParentalControl.query === 'function') return Lampa.ParentalControl.query(success, fail);
      } catch (e) {}
      if (typeof success === 'function') success();
    },
    redrawIPTV: function redrawIPTV() {
      try {
        if (Lampa.PlayerIPTV && typeof Lampa.PlayerIPTV.redrawChannel === 'function') Lampa.PlayerIPTV.redrawChannel();
      } catch (e) {}
    },
    storageCache: function storageCache(key, max, empty) {
      try {
        if (Lampa.Storage && typeof Lampa.Storage.cache === 'function') return Lampa.Storage.cache(key, max, empty);
      } catch (e) {}
      try {
        var arr = Lampa.Storage.get(key, empty);
        if (!Array.isArray(arr)) arr = (empty || []).slice();
        if (max && arr.length > max) arr = arr.slice(-max);
        return arr;
      } catch (e2) { return empty || []; }
    },
    storageAdd: function storageAdd(key, value) {
      try {
        if (Lampa.Storage && typeof Lampa.Storage.add === 'function') return Lampa.Storage.add(key, value);
      } catch (e) {}
      try {
        var list = Compat.array(key);
        var uniq = true;
        for (var i = 0; i < list.length; i++) {
          if (list[i] === value) { uniq = false; break; }
        }
        if (uniq) list.push(value);
        Compat.set(key, list);
      } catch (e2) {}
    },
    emptyView: function emptyView(params) {
      if (typeof Lampa.Empty === 'function') {
        try { return new Lampa.Empty(params); } catch (e) {}
      }
      var shim = {
        destroy: function destroy() {}
      };
      shim.render = function render() {
        return $('<div class="iptv-fallback-empty"></div>').html(params && params.descr ? params.descr : '');
      };
      return shim;
    },
    paramsSelect: function paramsSelect(name, values, def) {
      try {
        if (Lampa.Params && typeof Lampa.Params.select === 'function') return Lampa.Params.select(name, values, def);
      } catch (e) {}
      return '';
    },
    paramsTrigger: function paramsTrigger(name, def) {
      try {
        if (Lampa.Params && typeof Lampa.Params.trigger === 'function') return Lampa.Params.trigger(name, def);
      } catch (e) {}
      return '';
    },
    layerVisible: function layerVisible(html) {
      try {
        if (Lampa.Layer && typeof Lampa.Layer.visible === 'function') return Lampa.Layer.visible(html);
      } catch (e) {}
    },
    layerUpdate: function layerUpdate(html) {
      try {
        if (Lampa.Layer && typeof Lampa.Layer.update === 'function') return Lampa.Layer.update(html);
      } catch (e) {}
    },
    applyEnv: function applyEnv() {
      if (!document.body) return setTimeout(function () { try { Compat.applyEnv(); } catch (e) {} }, 100);
      var tv = Compat.isTV();
      if (tv) document.body.classList.add('iptv-tv');
      var hoverable = window.matchMedia ? window.matchMedia('(hover: hover)').matches : true;
      if (!hoverable || tv) document.body.classList.add('iptv-no-hover');
    }
  };
  try { Compat.applyEnv(); } catch (e) {}

var Utils = /*#__PURE__*/function () {
    function Utils() {
      _classCallCheck(this, Utils);
    }

    _createClass(Utils, null, [{
      key: "clear",
      value: function clear(str) {
        return str.replace(/\&quot;/g, '"').replace(/\&#039;/g, "'").replace(/\&amp;/g, "&").replace(/\&.+?;/g, '');
      }
    }, {
      key: "isHD",
      value: function isHD(name) {
        var math = name.toLowerCase().match(' .hd$| .нd$| .hd | .нd | hd$| нd$| hd | нd ');
        return math ? math[0].trim() : '';
      }
    }, {
      key: "clearHDSD",
      value: function clearHDSD(name) {
        return name.replace(/ hd$| нd$| .hd$| .нd$/gi, '').replace(/ sd$/gi, '').replace(/ hd | нd | .hd | .нd /gi, ' ').replace(/ sd /gi, ' ');
      }
    }, {
      key: "clearMenuName",
      value: function clearMenuName(name) {
        return name.replace(/^\d+\. /gi, '').replace(/^\d+ /gi, '');
      }
    }, {
      key: "clearChannelName",
      value: function clearChannelName(name) {
        return this.clearHDSD(this.clear(name));
      }
    }, {
      key: "hasArchive",
      value: function hasArchive(channel) {
        if (channel.catchup) {
          var days = parseInt(channel.catchup.days);
          if (!isNaN(days) && days > 0) return days;
        }

        return 0;
      }
    }, {
      key: "canUseDB",
      value: function canUseDB() {
        return DB.db && Lampa.Storage.get('iptv_use_db', 'indexdb') == 'indexdb';
      }
    }]);

    return Utils;
  }();

  
  var Filters = {
    isAdult: function isAdult(channel) {
      var text = ((channel.name || '') + ' ' + (channel.group || '')).toLowerCase();
      return /(^|[\s.\-_(\[\/])(18\+|xxx|adult|erotic|porn|\u043F\u043E\u0440\u043D\u043E|\u044D\u0440\u043E\u0442|\u0434\u043B\u044F \u0432\u0437\u0440\u043E\u0441\u043B\u044B\u0445|hustler|playboy|brazzers|venus|private)([\s.\-_)\/\]]|$)/.test(text);
    },
    channels: function channels(list) {
      var only_hd = Compat.field('iptv_only_hd', false);
      var hide_adult = Compat.field('iptv_hide_adult', false);
      var hide_foreign = Compat.field('iptv_hide_foreign', true);
      var hide_orig_only = Compat.field('iptv_hide_orig_only', true);
      var hidden_groups = HiddenGroups.list();
      var hide_regional = Compat.field('iptv_hidden_regional', true);
      return list.filter(function (channel) {
        if (only_hd && !Filters.isHD(channel)) return false;
        if (hide_adult && Filters.isAdult(channel)) return false;
        if (hide_foreign && Filters.isForeign(channel.name)) return false;
        if (hide_orig_only && channel._orig_only) return false;
        if (hide_regional && AutoGroups.isRegional(channel.group || '')) return false;
        if (hidden_groups.indexOf(channel.group) >= 0) return false;
        return true;
      });
    },
    isHD: function isHD(channel) {
      if (HDMark.find(channel)) return true;
      var text = ((channel.name || '') + ' ' + (channel.group || '')).toLowerCase();
      return /(^|[\s.\-_(\[\/])(hd|fhd|uhd|hdtv|1080p|1080i|720p|4k)([\s.\-_)\/\]]|$)/.test(text);
    },
    isForeign: function isForeign(name) {
      var codes = '|US|UK|USA|GB|IT|PL|ES|GR|TR|PK|KZ|NL|DE|PT|IL|CZ|BY|AU|FR|HU|SE|CN|BG|AR|MX|JP|RO|RS|MD|GE|AM|AZ|UZ|LT|LV|EE|IN|IR|SA|AE|EG|';
      var t = String(name || '').replace(/\s*\([^)]*\)\s*$/, ' ').trim();
      var guard = 0;
      while (guard++ < 8) {
        var m = t.match(/\s+\b(?:4k|uhd|fhd|hdtv|hd|orig|sd|1080p|1080i|720p)\b\s*$/i);
        if (m) {
          t = t.slice(0, m.index).trim();
          continue;
        }
        var m2 = t.match(/\s+\d+\s*$/);
        if (m2) {
          t = t.slice(0, m2.index).trim();
          continue;
        }
        break;
      }
      var m3 = t.match(/(^|\s)([a-zA-Z]{2,3})$/);
      return m3 ? codes.indexOf('|' + m3[2].toUpperCase() + '|') >= 0 : false;
    },
    menu: function menu(channels) {
      var result = [{ name: '', count: channels.length }];
      channels.forEach(function (channel) {
        var find = result.find(function (item) { return item.name === channel.group; });
        if (find) find.count++;else result.push({ name: channel.group, count: 1 });
      });
      return result;
    },
    sortNumber: function sortNumber(channel) {
      var match = (channel.name || '').match(/^\s*(\d+)/);
      return match ? parseInt(match[1]) : 999999;
    },
    sort: function sort(list) {
      var type = Compat.field('iptv_channel_sort', 'name');
      if (type == 'name') {
        list.sort(function (a, b) {
          var an = (a.name || '').toLowerCase();
          var bn = (b.name || '').toLowerCase();
          var ac = /^[\u0400-\u04FF]/.test(an) ? 0 : 1;
          var bc = /^[\u0400-\u04FF]/.test(bn) ? 0 : 1;
          if (ac !== bc) return ac - bc;
          if (ac === 0 && an.localeCompare) {
            var lc = an.localeCompare(bn, 'ru');
            if (lc !== 0) return lc;
            return an < bn ? -1 : an > bn ? 1 : 0;
          }
          return an < bn ? -1 : an > bn ? 1 : 0;
        });
      } else if (type == 'number') {
        list.sort(function (a, b) { return Filters.sortNumber(a) - Filters.sortNumber(b); });
      }
      return list;
    },
    reload: function reload() {
      if (window.cub_iptv_reload) window.cub_iptv_reload();
    }
  };


  // IPTV: автоматические категории — плагин игнорирует папки плейлиста и сам раскладывает
  // каналы по логическим группам. Папка «Взрослые» (18+) не трогается: каналы из неё
  // сохраняют исходную группу, чтобы работали скрытие и родительский контроль.
  var AutoGroups = {
    order: ['', 'Федеральные', 'Новостные', 'Кино', 'Кинозалы', 'Детские', 'Развлекательные', 'Познавательные', 'Музыка', 'Спорт', 'Региональные', 'Религиозные', 'Прочие'],
    rx: function rx(tokens) {
      var parts = [];
      for (var i = 0; i < tokens.length; i++) {
        var t = tokens[i];
        if (t.charAt(0) == '#') parts.push('(^|[^а-яёa-z0-9])(?:' + t.slice(1) + ')(?=$|[^а-яёa-z0-9])');
        else parts.push(t);
      }
      return new RegExp(parts.join('|'), 'i');
    },
    rules: null,
    rulesList: function rulesList() {
      if (this.rules) return this.rules;
      var rx = this.rx;
      this.rules = [
        [rx(['мульт','детск','дети','детям','карусель','дисней','disney','никелодеон','nickelodeon','cartoon','gulli','boomerang','tiji','аниме','малыш','беби','baby','kids','junior','#мама','gametoon']), 'Детские'],
        [rx(['кинопремьер','кинопоказ','кинокомеди','кинохит','многосерийн','родное кино','наше кино','дом кино','иллюзион','кинозал','киносерия']), 'Кинозалы'],
        [rx(['кино','фильм','movie','cinema','сериал','синема','tv1000','kino','#высоцкий','рязанов','ностальг']), 'Кино'],
        [rx(['da vinci','вегетариан','космическ','психолог','здоров','загородн','#успех','кто есть кто','#патриот','#ратник','мир вокруг','#орел и решка','драйв','#арсенал','зоопарк','аппетит','журнал','#повар','rt ?док','rt ?doc','discovery','nat ?geo','national geo','animal planet','истори','наук','познан','знани','365 дней','техно','техник','#охот','рыбал','кулинар','готовим','усадьба','#дача','#авто','путешеств','travel','вокруг света','планета','загадки','тайн','природ','животн','explor','documentar','мода','#еда','вкусн']), 'Познавательные'],
        [rx(['espnews']), 'Спорт'],
        [rx(['рбк','извести','вести','вестник','news','новост','cnn','bbc','#dw','deutsche welle','france 24','al ?jazeera','дождь','деловой','бизнес','business','bloomberg','информ','rtvi','настоящее время','лдпр','красная линия','#вместе-?рф']), 'Новостные'],
        [rx(['муз-тв','муз тв','#муз','музык','music','#mtv','шансон','европа плюс','радио','trace','mezzo','bridge','#маэстро','songtv','lo-?fi']), 'Музыка'],
        [rx(['матч','футбол','хоккей','бокс','бойцов','борьб','спорт','#кхл','ufc','wwe','boxing','fight','eurosport','сетанта','теннис','tennis','биатлон','фигурн','гольф','golf','снукер','дартс','geo super']), 'Спорт'],
        [rx(['#че','#ю','2x2','#тв ?-?3','#тнт4','пятниц','#суббота','юмор','шоу','позитив','сарафан','смех','анекдот','прикол','#квн']), 'Развлекательные'],
        [rx(['#первый','#россия','#нтв','#тнт(?! ?4)','#рен ?тв','ren ?tv','#пятый','#звезда','#стс','домашний','#мир','твц','#тв ?-?ц','#отр','культура','#тв ?центр','санкт']), 'Федеральные'],
        [rx(['спас','#союз','никея','православ','христиан','церков','псалм','молитв','gospel','ewtn','#cbn','радонеж','#вера','#бог','коран','мусульман','намаз','мечет','islam','#собор','#храм','#надежда','хузур','#открытый мир']), 'Религиозные'],
        [rx(['архыз','мурманск','кубан','#дон','тверь','вятка','саратов','волгоград','приморь','крым','севастопол','белгород','липецк','#тула','рязан(?!ов)','пермь','челябинск','красноярск','иркутск','владивосток','воронеж','#орел(?! и решка)','брянск','тамбов','курск','смоленск','псков','новгород','хабаровск','#омск','#томск','тюмень','новосибирск','краснодар','#ростов','самар','#уфа','башкир','татар','#чуваш','мордов','#коми','якут','камчатк','сахалин','#амур','#алтай','бурят','калмык','дагестан','чечн','ингуш','кабардин','осет','адыг','карача','карел','архангельск','вологод','череповец','костром','ярослав','иваново','владимир(?! vysotsk|аский)','нижний новгород','казан','екатеринбург','магнитогорск','сургут','ханты','ямал','оренбург','урган','ульяновск','пенз','#киров','сыктывкар','ставропол','астрахан','#обл','области','регион','губерни','местн','городск','#город','тв-ком','тв ком','аист','#360','360°','#бст','#бтк']), 'Региональные']
      ];
      return this.rules;
    },
    hintsList: function hintsList() {
      if (this.hints) return this.hints;
      var rx = this.rx;
      this.hints = [
        [rx(['спорт']), 'Спорт'],
        [rx(['музык']), 'Музыка'],
        [rx(['мульт','детск','детям','дети']), 'Детские'],
        [rx(['кино']), 'Кино'],
        [rx(['новост','news','информ']), 'Новостные'],
        [rx(['познав','документ','наук','образов']), 'Познавательные'],
        [rx(['развлек','юмор']), 'Развлекательные'],
        [rx(['регион','местн']), 'Региональные'],
        [rx(['религ']), 'Религиозные'],
        [rx(['федер','эфир']), 'Федеральные']
      ];
      return this.hints;
    },
    isRegional: function isRegional(name) {
      var t = (name || '').toLowerCase();
      return /\u0440\u0435\u0433\u0438\u043e\u043d/.test(t);
    },
    isAdultGroup: function isAdultGroup(name) {
      var t = (name || '').toLowerCase();
      return /(^|[^а-яёa-z0-9])(18\+|xxx|adult|erotic|porn|порно|эрот|для взрослых|взросл|hustler|playboy|brazzers|venus|private)/.test(t);
    },
    classify: function classify(name, hint) {
      var t = (name || '').toLowerCase().replace(/^\s*\d+\s*[.)\-—]+/, ' ').replace(/ hd$| fhd$| uhd$| 4k$/i, '');
      var rules = this.rulesList();
      for (var i = 0; i < rules.length; i++) {
        if (rules[i][0].test(t)) return rules[i][1];
      }
      if (hint) {
        var h = hint.toLowerCase();
        var hints = this.hintsList();
        for (var j = 0; j < hints.length; j++) {
          if (hints[j][0].test(h)) return hints[j][1];
        }
      }
      return '';
    },
    apply: function apply(channels) {
      var enabled = Compat.field('iptv_auto_groups', true) !== false;
      for (var i = 0; i < channels.length; i++) {
        var c = channels[i];
        if (c._group_original === undefined) c._group_original = c.group || '';
        if (this.isAdultGroup(c._group_original) || this.isAdultGroup(c.name)) { c.group = 'Взрослые'; continue; }
        if (enabled) c.group = this.classify(c.name, c._group_original) || 'Прочие';
        else c.group = c._group_original;
      }
      return channels;
    },
    sortMenu: function sortMenu(menu) {
      var idx = {};
      for (var i = 0; i < this.order.length; i++) idx[this.order[i]] = i;
      var list = [];
      for (var j = 0; j < menu.length; j++) {
        var name = menu[j].name || '';
        var o = idx[name] !== undefined ? idx[name] : 900 + j;
        if (this.isAdultGroup(name)) o = 9999;
        list.push({ item: menu[j], o: o, p: j });
      }
      list.sort(function (a, b) { return a.o - b.o || a.p - b.p; });
      var out = [];
      for (var k = 0; k < list.length; k++) out.push(list[k].item);
      return out;
    }
  };

  var HDMark = {
    key: function key(channel) {
      return Lampa.Storage.get('iptv_favotite_save', 'url') == 'name' ? 'name:' + Utils.clearChannelName(channel.name) : 'url:' + channel.url;
    },
    find: function find(channel) {
      var marks = Compat.array('iptv_hd_marks');
      return Array.isArray(marks) && marks.indexOf(this.key(channel)) >= 0;
    },
    add: function add(channel) {
      var marks = Compat.array('iptv_hd_marks');
      if (!Array.isArray(marks)) marks = [];
      var k = this.key(channel);
      if (marks.indexOf(k) < 0) marks.push(k);
      Compat.set('iptv_hd_marks', marks);
    },
    remove: function remove(channel) {
      var marks = Compat.array('iptv_hd_marks');
      if (!Array.isArray(marks)) marks = [];
      var k = this.key(channel);
      Compat.set('iptv_hd_marks', marks.filter(function (m) { return m !== k; }));
    },
    toggle: function toggle(channel) {
      this.find(channel) ? this.remove(channel) : this.add(channel);
    }
  };



  var Sync = {
    enabled: function enabled() {
      return Lampa.Storage.get('iptv_sync_backup', true) !== false;
    },
    saveFavorites: function saveFavorites() {
      if (!this.enabled()) return;
      try { Compat.set('iptv_favorite_channels', favorites); } catch (e) {}
    },
    saveLocked: function saveLocked() {
      if (!this.enabled()) return;
      try { Compat.set('iptv_locked_channels', locked); } catch (e) {}
    },
    saveParams: function saveParams(id, params) {
      if (!this.enabled()) return;
      try { Compat.set('iptv_sync_params_' + id, params); } catch (e) {}
    },
    loadParams: function loadParams(id) {
      return this.enabled() ? Compat.object('iptv_sync_params_' + id) : null;
    },
    savePlaylist: function savePlaylist(id, data) {
      if (!this.enabled()) return;
      try {
        var str = JSON.stringify(data);
        if (str.length < 500000) Compat.set('iptv_sync_playlist_' + id, str);
      } catch (e) {}
    },
    loadPlaylist: function loadPlaylist(id) {
      return this.enabled() ? Compat.object('iptv_sync_playlist_' + id) : null;
    },
    check: function check() {
      var stored_f = Compat.array('iptv_favorite_channels');
      if (Array.isArray(stored_f) && stored_f.length) {
        var changed = false;
        stored_f.forEach(function (f) {
          if (!Favorites.find(f)) {
            favorites.push(f);
            if (Utils.canUseDB()) DB.addData('favorites', f[Favorites.key()], f)["catch"](function () {});
            changed = true;
          }
        });
        if (changed) this.saveFavorites();
      }
      var stored_l = Compat.array('iptv_locked_channels');
      if (Array.isArray(stored_l) && stored_l.length) {
        var changed_l = false;
        stored_l.forEach(function (k) {
          if (!Locked.find(k)) {
            locked.push(k);
            if (Utils.canUseDB()) DB.addData('locked', k, k)["catch"](function () {});
            changed_l = true;
          }
        });
        if (changed_l) this.saveLocked();
      }
    }
  };



  var HiddenGroups = {
    list: function list() {
      var l = Compat.array('iptv_hidden_groups');
      return Array.isArray(l) ? l : [];
    },
    hidden: function hidden(name) {
      return this.list().indexOf(name) >= 0;
    },
    add: function add(name) {
      var l = this.list();
      if (l.indexOf(name) < 0) {
        l.push(name);
        Compat.set('iptv_hidden_groups', l);
      }
    },
    remove: function remove(name) {
      Compat.set('iptv_hidden_groups', this.list().filter(function (n) { return n !== name; }));
    },
    filter: function filter(list) {
      var hidden = this.list();
      return hidden.length ? list.filter(function (c) { return hidden.indexOf(c.group) < 0; }) : list;
    }
  };



  var QualityPref = {
    all: function all() {
      var p = Lampa.Storage.get('iptv_quality_pref', '{}');
      return typeof p == 'object' && !Array.isArray(p) ? p : {};
    },
    get: function get(base) {
      return this.all()[base] || '';
    },
    set: function set(base, url) {
      var p = this.all();
      if (url) p[base] = url;else delete p[base];
      Compat.set('iptv_quality_pref', p);
    }
  };

  var ShiftPref = {
    all: function all() {
      var p = Lampa.Storage.get('iptv_shift_pref', '{}');
      return typeof p == 'object' && !Array.isArray(p) ? p : {};
    },
    get: function get(base) {
      return this.all()[base];
    },
    set: function set(base, shift) {
      var p = this.all();
      p[base] = shift;
      Compat.set('iptv_shift_pref', p);
    },
    remove: function remove(base) {
      var p = this.all();
      delete p[base];
      Compat.set('iptv_shift_pref', p);
    }
  };

  var Dedup = {
    qrank: function qrank(q) {
      if (q === 'uhd') return 4;
      if (q === 'fhd') return 3;
      if (q === 'hd') return 2;
      if (q === 'sd') return 0;
      return 1;
    },
    qlabel: function qlabel(q) {
      if (q === 'uhd') return '4K';
      if (q === 'fhd') return 'FHD';
      if (q === 'hd') return 'HD';
      if (q === 'sd') return 'SD';
      return 'Обычный';
    },
    targetShift: function targetShift() {
      var base = parseInt(Compat.field('iptv_timeshift_base', 3)) || 0;
      return -new Date().getTimezoneOffset() / 60 - base;
    },
    info: function info(name) {
      var s = String(name || '').toLowerCase().replace(/\s+/g, ' ').trim();
      var shift = 0;
      var sm = s.match(/(?:^|\s)([+-])(\d{1,2})(?=\s*\(|$|\s+\b(?:orig|fhd|uhd|4k|hdtv|hd|2160p|1080p|720p|sd)\b)/);
      if (sm) {
        var sv = parseInt(sm[2], 10);
        if (sv >= 1 && sv <= 12) {
          shift = sm[1] === '+' ? sv : -sv;
          s = (s.slice(0, sm.index) + ' ' + s.slice(sm.index + sm[0].length)).replace(/\s+/g, ' ').trim();
        }
      }
      var bracket = '';
      var bm = s.match(/\s*\([^)]*\)\s*$/);
      if (bm) {
        bracket = bm[0].replace(/\s+/g, ' ').trim();
        s = s.slice(0, bm.index).trim();
      }
      var quality = 'normal';
      var isOrig = false;
      var consumed = '';
      var reTok = /(?:\s*\b(?:orig|fhd|uhd|4k|hdtv|hd|2160p|1080p|720p|sd)\b)+\s*$/;
      var guard = 0;
      while (guard++ < 12) {
        var tm = s.match(reTok);
        if (!tm) break;
        consumed = tm[0] + consumed;
        s = s.slice(0, tm.index).trim();
      }
      if (consumed) {
        consumed.replace(/(orig|fhd|uhd|4k|hdtv|hd|2160p|1080p|720p|sd)/g, function (t) {
          if (t === 'orig') isOrig = true;
          else if (t === 'uhd' || t === '4k' || t === '2160p') {
            if (quality === 'normal' || quality === 'fhd' || quality === 'hd' || quality === 'sd') quality = 'uhd';
          } else if (t === 'fhd' || t === '1080p') {
            if (quality === 'normal' || quality === 'hd' || quality === 'sd') quality = 'fhd';
          } else if (t === 'hd' || t === 'hdtv' || t === '720p') {
            if (quality === 'normal' || quality === 'sd') quality = 'hd';
          } else if (t === 'sd') {
            if (quality === 'normal') quality = 'sd';
          }
          return t;
        });
      }
      var base = (s + (bracket ? ' ' + bracket : '')).trim();
      return { base: base, quality: quality, orig: isOrig, shift: shift };
    },
    isAdultCh: function isAdultCh(ch) {
      var text = ((ch.name || '') + ' ' + (ch.group || '') + ' ' + (ch._group_original || '')).toLowerCase();
      return /(^|[\s.\-_(\[\/])(18\+|xxx|adult|erotic|porn|порно|эрот|взросл|hustler|playboy|brazzers|venus|private)([\s.\-_)\/\]]|$)/.test(text);
    },
    rank: function rank(ch) {
      var k = 0;
      if (ch._dedup_foreign) k += 100000;
      k += (4 - Dedup.qrank(ch._dedup_quality)) * 1000;
      if (ch._dedup_orig) k += 100;
      var sh = ch._dedup_shift || 0;
      k += Math.abs(sh - Dedup.targetShift());
      return k;
    },
    pick: function pick(list) {
      var pref_url = QualityPref.get(list[0]._dedup_base);
      var best = pref_url ? list.filter(function (c) { return c.url == pref_url; })[0] : null;
      if (!best) {
        best = list.slice().sort(function (a, b) {
          return Dedup.rank(a) - Dedup.rank(b);
        })[0];
      }
      return best;
    },
    apply: function apply(channels) {
      if (!channels || !channels.length) return channels;
      channels.forEach(function (c) {
        c.merged = null;
        c._orig_only = false;
      });
      var merge = Compat.field('iptv_dedup_quality', true);
      if (!merge) return channels;
      var groups = {};
      var order = [];
      var used_urls = {};
      var out = [];
      channels.forEach(function (c) {
        if (Dedup.isAdultCh(c)) {
          out.push(c);
          return;
        }
        var inf = Dedup.info(c.name);
        var base = inf.base || 'url:' + c.url;
        if (c.url && used_urls[c.url]) return;
        if (c.url) used_urls[c.url] = true;
        c._dedup_base = base;
        c._dedup_quality = inf.quality;
        c._dedup_orig = inf.orig;
        c._dedup_shift = inf.shift;
        c._dedup_foreign = Filters.isForeign(c.name);
        if (!groups[base]) {
          groups[base] = { variants: [] };
          order.push(base);
        }
        groups[base].variants.push(c);
      });
      order.forEach(function (base) {
        var list = groups[base].variants;
        if (list.length === 1) {
          var only = list[0];
          only.merged = [only];
          if (only._dedup_orig) only._orig_only = true;
          out.push(only);
          return;
        }
        var main = Dedup.pick(list);
        main.merged = list.slice();
        out.push(main);
      });
      return out;
    },
    qualityLabel: function qualityLabel(ch) {
      var parts = [Dedup.qlabel(ch._dedup_quality || 'normal')];
      if (ch._dedup_shift) parts.push((ch._dedup_shift > 0 ? '+' : '') + ch._dedup_shift);
      if (ch._dedup_orig) parts.push('orig');
      return parts.join(' ');
    }
  };

  var Moves = {
    all: function all() {
      return Compat.object('iptv_channel_moves');
    },
    get: function get(base) {
      if (!base) return '';
      return this.all()[base] || '';
    },
    set: function set(channel, group) {
      var base = channel._dedup_base || (Dedup.info(channel.name) || {}).base;
      if (!base) return;
      var p = this.all();
      if (group) p[base] = group; else delete p[base];
      Compat.set('iptv_channel_moves', p);
    },
    apply: function apply(channels) {
      var p = this.all();
      var keys = Object.keys(p);
      if (!keys.length) return channels;
      for (var i = 0; i < channels.length; i++) {
        var c = channels[i];
        var base = c._dedup_base || (Dedup.info(c.name) || {}).base;
        if (!base) continue;
        var g = p[base];
        if (!g) continue;
        c._moved_group = g;
        c.group = g;
        if (c.merged) {
          for (var j = 0; j < c.merged.length; j++) c.merged[j].group = g;
        }
      }
      return channels;
    }
  };


global.__IPTV = { Compat: Compat, Utils: Utils, Filters: Filters, AutoGroups: AutoGroups, Dedup: Dedup, Moves: Moves, HiddenGroups: HiddenGroups, QualityPref: QualityPref, ShiftPref: ShiftPref, HDMark: HDMark };
