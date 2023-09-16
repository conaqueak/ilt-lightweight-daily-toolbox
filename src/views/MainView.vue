<template>
    <div id="component-main">
        <el-container class="container">
            <el-aside width="200px">
                <NavigationView />
            </el-aside>
            <el-container class="page-right-side">
                <NewsView v-if="this.$store.state.currentTab == 1" />
                <UUIDView v-if="this.$store.state.currentTab == 2" />
                <RandomView v-if="this.$store.state.currentTab == 3" />
                <UsefulView v-if="this.$store.state.currentTab == 4" />
                <ProfileView v-if="this.$store.state.currentTab == 5" />
                <el-footer class="footer">© 2023 IcedLemonTea. All Rights Reserved.</el-footer>
            </el-container>
        </el-container>
    </div>
</template>

<script>
import axios from 'axios';
import NavigationView from './NavigationView.vue';
import NewsView from './NewsView.vue';
import UUIDView from './UUIDView.vue';
import RandomView from './RandomView.vue';
import UsefulView from './UsefulView.vue';
import ProfileView from './ProfileView.vue';

export default {
    components: {
        NavigationView,
        NewsView,
        UUIDView,
        RandomView,
        UsefulView,
        ProfileView
    },
    data() {
        return {
            account: '',
            newsList: []
        };
    },
    methods: {
        goBack() {
            console.log('go back');
        }
    },
    beforeMount() {
        (async () => {
            await axios.get('../../data.json').then(response => { this.newsList = response.data; });
        })();
    }
}
</script>

<style  scoped>
#component-main {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    overflow: auto;
}

.container {
    height: 100%;
    max-height: 100vh;
}

/* .page-right-side {
    overflow-y: scroll;
} */

.footer {
    display: flex;
    justify-content: center;
    align-items: center;
}

.main-title {
    font-size: 3rem;
    font-weight: bold;
}

.news-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 3rem;
}

.news-list li {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 850px;
    height: 200px;
}

.news-list li:not(:first-child) {
    margin-top: 2rem;
}

.news-list .news-text {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: space-between;
    height: 100%;
    padding: 2rem;
    background-color: rgba(0, 0, 0, .5);
    color: white;
}
</style>