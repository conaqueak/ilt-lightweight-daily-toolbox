<template>
    <div id="component-news">
        <el-header class="header">首页</el-header>
        <el-main class="main">
            <p class="main-title">今日要闻</p>
            <el-carousel :interval="1500" type="card" height="200px">
                <el-carousel-item v-for="item in newsList" :key="item.Id">
                    <img :src="item.HomeImagePath" />
                </el-carousel-item>
            </el-carousel>
            <ul class="news-list">
                <li v-for="item in newsList" :key="item.Id">
                    <img :src="item.HomeImagePath" />
                    <div class="news-text">
                        <p class="news-title">{{ item.Title }}</p>
                        <p class="news-desc">{{ item.Summary }}</p>
                        <p class="news-date">{{ item.PublishDate }}</p>
                    </div>
                </li>
            </ul>
        </el-main>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    data() {
        return {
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
            // console.log(this.newsList);
        })();
    }
}
</script>

<style  scoped>
.header {
    display: flex;
    align-items: center;
    font-size: 2rem;
    padding: 3rem;
}

.main {
    overflow: auto;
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