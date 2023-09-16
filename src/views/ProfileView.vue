<template>
    <div id="component-profile">
        <el-header class="header">个人中心</el-header>
        <el-main class="main">
            <el-avatar :size="150" src="Icon.jpg"></el-avatar>
            <el-descriptions class="margin-top" title="账号信息" :column="3" border>
                <el-descriptions-item>
                    <template slot="label">
                        <i class="el-icon-user"></i>
                        用户名
                    </template>
                    admin
                </el-descriptions-item>
                <el-descriptions-item>
                    <template slot="label">
                        <i class="el-icon-mobile-phone"></i>
                        手机号
                    </template>
                    18100000000
                </el-descriptions-item>
                <el-descriptions-item>
                    <template slot="label">
                        <i class="el-icon-location-outline"></i>
                        居住地
                    </template>
                    香港特别行政区
                </el-descriptions-item>
                <el-descriptions-item>
                    <template slot="label">
                        <i class="el-icon-tickets"></i>
                        备注
                    </template>
                    <el-tag size="small">学校</el-tag>
                </el-descriptions-item>
                <el-descriptions-item>
                    <template slot="label">
                        <i class="el-icon-office-building"></i>
                        联系地址
                    </template>
                    香港特别行政区
                </el-descriptions-item>
            </el-descriptions>
            <el-calendar v-model="value">
            </el-calendar>
        </el-main>
    </div>
</template>

<script>
export default {
    data() {
        return {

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