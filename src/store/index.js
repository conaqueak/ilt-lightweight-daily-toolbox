import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
	state: {
		currentTab: 1
	},
	getters: {
	},
	mutations: {
		updateCurrentTab(state, { tab }) {
			state.currentTab = tab.tab;
		}
	},
	actions: {
		updateCurrentTab(commit, index) {
			commit.commit('updateCurrentTab', {
				tab: index
			});
		}
	},
	modules: {
	}
})
