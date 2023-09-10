<template>
    <div id="component-navigation">
        <el-menu default-active="1" class="el-menu-vertical-demo">
            <el-menu-item index="1" @click="clickTab(1)">
                <i class="el-icon-menu"></i>
                <span slot="title">首页</span>
            </el-menu-item>
            <el-menu-item index="2" @click="clickTab(2)">
                <i class="el-icon-menu"></i>
                <span slot="title">UUID生成器</span>
            </el-menu-item>
            <el-menu-item index="3" @click="clickTab(3)">
                <i class="el-icon-menu"></i>
                <span slot="title">随机数生成器</span>
            </el-menu-item>
            <el-menu-item index="4" @click="clickTab(4)">
                <i class="el-icon-menu"></i>
                <span slot="title">实用网址合集</span>
            </el-menu-item>
            <el-menu-item index="5" @click="clickTab(5)">
                <i class="el-icon-menu"></i>
                <span slot="title">个人中心</span>
            </el-menu-item>
            <el-menu-item index="6" @click="logout()">
                <i class="el-icon-menu"></i>
                <span slot="title">退出</span>
            </el-menu-item>
        </el-menu>
    </div>
</template>

<script>
export default {
    data() {
        return {
            account: ''
        };
    },
    methods: {
        clickTab(index) {
            this.$store.dispatch('updateCurrentTab', {
                tab: index
            })
        },
        logout() {
            localStorage.clear();
            this.$router.push({
                path: '/'
            });
            location.reload();
        }
    }
}
</script>

<style>
#component-navigation {
    height: 100%;
}

.el-menu-vertical-demo {
    height: 100%;
}
</style>