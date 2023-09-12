<template>
    <div id="component-uuid">
        <el-header class="header">UUID生成器</el-header>
        <el-main class="main">
            <el-button type="primary" plain @click="generateNewUUID()">生成新的UUID</el-button>
            <el-button type="danger" plain @click="clearUUIDHistory()">清空生成记录</el-button>
            <el-table :data="tableData" stripe style="width: 100%">
                <el-table-column prop="id" label="序号" width="150">
                </el-table-column>
                <el-table-column prop="genTime" label="生成时间" width="300">
                </el-table-column>
                <el-table-column prop="uuid" label="UUID">
                </el-table-column>
            </el-table>
        </el-main>
    </div>
</template>

<script>
import { v4 } from 'uuid';

export default {
    data() {
        return {
            tableData: []
        };
    },
    methods: {
        goBack() {
            this.$store.dispatch('updateCurrentTab', {
                tab: 1
            })
        },
        generateNewUUID() {
            const time = new Date();
            this.tableData.push(new Object({
                id: this.tableData.length + 1,
                genTime: `${time.toLocaleDateString()} ${time.toLocaleTimeString()}`,
                uuid: v4()
            }));
        },
        clearUUIDHistory() {
            this.tableData = [];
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