<template>
    <div id="component-useful">
        <el-header class="header">实用网址合集</el-header>
        <el-main class="main">
            <el-collapse v-model="activeNames">
                <el-collapse-item v-for="(item, index) in data" :title="item.title" :name="index">
                    <div><a :href="item.address" target="_blank">点击跳转</a></div>
                </el-collapse-item>
            </el-collapse>
        </el-main>
    </div>
</template>

<script>
export default {
    data() {
        return {
            activeNames: [],
            data: [
                {
                    title: '中国大学慕课MOOC',
                    address: 'https://www.icourse163.org/'
                },
                {
                    title: '好大学慕课MOOC',
                    address: 'https://www.cnmooc.org/'
                }
            ]
        };
    },
    methods: {
        goBack() {
            this.$store.dispatch('updateCurrentTab', {
                tab: 1
            })
        }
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
</style>