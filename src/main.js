import './assets/main.css'

import {createApp} from 'vue'
import App from './App.vue'
import Weather from "./components/xiaomi/weather.vue";
import Humidifier from "./components/xiaomi/humidifier.vue";
import Magnet from "./components/xiaomi/magnet.vue";
import Motion from "./components/xiaomi/motion.vue";
import Leak from "./components/xiaomi/leak.vue";
import RadiatorValve from "./components/xiaomi/valve.vue";
import HVAC from "./components/cooper_hunter/hvac.vue";
import Thermostat from "./components/terneo/thermostat.vue";
import LGTV from "./components/lg/tv.vue";
import DeskLight from "./components/wled/desk.vue";
import Guard from "./components/guard/guard.vue";
import Battery from "./components/marstek/venus.vue";
import History from "./components/history/history.vue";
import Forecast from "./components/weather/forecast.vue";
import DysonHumidifyCool from "./components/dyson/humidify.vue";
import RoborockVacuum from "./components/roborock/vacuum.vue";
import EcoFlowDelta2 from "./components/ecoflow/delta2.vue";
import WaterFilters from "./components/filters/water.vue";
import UtilityMeters from "./components/meters/meters.vue";
import Dishes from "./components/recipes/dishes.vue";
import SynologyNas from "./components/synology/nas.vue";
import BluetoothSpeaker from "./components/bluetooth/speaker.vue";
import MatterPlug from "./components/matter/plug.vue";

const app = createApp(App);

app
    .component('zhimi.humidifier.ca1', Humidifier)
    .component('lumi.sensor_magnet.aq2', Magnet)
    .component('lumi.sensor_motion.aq2', Motion)
    .component('lumi.sensor_wleak.aq1', Leak)
    .component('lumi.weather.v1', Weather)
    .component('moes.hy368', RadiatorValve)
    .component('cooper_hunter.nordic_evo_2', HVAC)
    .component('terneo', Thermostat)
    .component('lgtv', LGTV)
    .component('wled', DeskLight)
    .component('guard', Guard)
    .component('marstek.venus_e', Battery)
    .component('history', History)
    .component('open_meteo', Forecast)
    .component('dyson.humidify_cool', DysonHumidifyCool)
    .component('roborock.vacuum', RoborockVacuum)
    .component('ecoflow.delta2', EcoFlowDelta2)
    .component('water_filters', WaterFilters)
    .component('utility_meters', UtilityMeters)
    .component('recipes', Dishes)
    .component('synology.nas', SynologyNas)
    .component('bluetooth.speaker', BluetoothSpeaker)
    .component('matter.plug', MatterPlug)
;

app.mount('#app')
