define([
    "/components/selectbox/selectbox.js",
], function(selectBox) {
    return {
        name: 'v-header',
        template: '\
	  <div class="header fluid clearboth" v-if="isLoadFinish">\
		    <div class="container_box clearboth">\
                        <div :class="deviceMessage.logoClass" class="fl commonLogo marginleft_15"></div>\
		      <div class="productname fl paddingleft_15 marginleft_15 border_1px_left text_left_right">{{deviceMessage.productTitle}}</div>\
	        <div class="btn_box fr">\
	          <div id="logout_btn" class="logout fl marginright_20" @click="logout" v-if="!hiddenLogout" >{{ $t("logout") }}</div>\
	          <div :class="[{\'Super_mobileOrPc\':isLvOrSk,\'mobileOrPc\':!isLvOrSk},\'marginright_20\',\'fl\']" v-if="$util.isMobile() && !isRepeater" @click="toMobile">{{$t(\'footer.touchUI\')}}</div>\
	          <div v-if="selectLangList && selectLangList.length > 1" class= \'selectLang fr\'>\
	            <div class="iconWorld left_6"></div>\
	            <select-box class="wordSize" \
	            :active="chooseLangActive" \
	            :maxRows="15" \
	            :selectList="selectLangList" \
	            @itemClick="changeLang" \
	            ></select-box>\
	          </div>\
	        </div>\
		    </div>\
		  </div>\
		',
        props: {
            hiddenLogout: {
              default: false
            }
        },
        components:{
          selectBox:selectBox,
        },
        data: function(){
            return {
              isLoadFinish:false,
              chooseLangActive:this.$t('index.lang.zh'),
            }
        },
        created: function() {
          var self = this ;
          this.chooseLangActive = this.$t('index.lang.'+g_userLang)
          this.$store.dispatch('multiGets',['deviceinfo'] ).then(function(){
             self.isLoadFinish = true ;
          })
        },
        mounted: function(){
          
        },
        computed:{
          selectLangList:function(){
              var newStringList = [] ;
              for(var i =0;i<g_Lang.length;i++){
                newStringList[i] = this.$t('index.lang.'+g_Lang[i]['lang'])
              }
              return newStringList ;
          },
          deviceinfoData:function() {
            return this.$store.state.Api.deviceinfo
          },
          isLvOrSk:function(){
                 return g_userLang == 'lv' || g_userLang == 'sl' || g_userLang ==  'hr' || g_userLang == 'th';
          },
          guide:function() {
            return this.$store.state.Api.guide && this.$store.state.Api.guide.guide
          },
          deviceMessage:function(){
            return this.deviceinfoData ? (this.$util.getDeviceMessage(this.deviceinfoData)||'') : ''
          },
          isRepeater:function(){
            return this.$store.getters.isRepeater
          }
        },
        methods: {
          logout: function() {
            this.$store.dispatch('commonPost', { name: 'user_logout',writeOnly: true}).then(function(){
                window.location.href = "/";
            })
          },
          changeLang: function(data) {
            var index = data.index;
            var curLanguage=g_Lang[index].lang;
            this.delCookie('Language');
            this.setCookie('Language', curLanguage, 365);
            var toPost = {"Language":curLanguage}
            this.chooseLangActive = this.selectLangList[index]
            this.$store.dispatch('commonPost',{ name: 'language',data:toPost,writeOnly: true}).then(function(){
              window.location.reload();
            })
          },
          setCookie: function (name, value, day) {
            if(day !== 0){    
              var expires = day * 24 * 60 * 60 * 1000;
              var date = new Date(+new Date()+expires);
              document.cookie = name + "=" + escape(value) + ";expires=" + date.toUTCString()+";path=/";
            }else{
              document.cookie = name + "=" + escape(value);
            }
          },
          delCookie: function(name) {
            this.setCookie(name,'',-1)
          },
          toMobile:function(){
              var Logined = this.$store.state.Data.login.isLogin ;
              if(this.guide===false){
                  window.location.href = "/small/html/guide.html";
              }else{
                if(Logined){
                    window.location.href = "/small/html/home.html";
                }else{
                    window.location.href = "/small/html/index.html";
                }
              }
          }
        }
    }
});
