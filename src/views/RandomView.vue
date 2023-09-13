<template>
    <div id="component-random">
        <el-header class="header">随机数生成器</el-header>
        <el-main class="main">
            <el-button type="primary" plain @click="generateNewRandom()">生成新的随机数</el-button>
            <el-button type="danger" plain @click="clearRandomHistory()">清空生成记录</el-button>
            <div>
                最小值：<el-input-number v-model="beginNumber" :min="0" :max="9999"></el-input-number>
                最大值：<el-input-number v-model="endNumber" :min="1" :max="10000"></el-input-number>
                生成数量：<el-input-number v-model="numberAmount" :min="1" :max="10"></el-input-number>
            </div>
            <el-table :data="tableData" stripe style="width: 100%">
                <el-table-column prop="id" label="序号" width="150">
                </el-table-column>
                <el-table-column prop="genTime" label="生成时间" width="300">
                </el-table-column>
                <el-table-column prop="random" label="随机数">
                </el-table-column>
            </el-table>
        </el-main>
    </div>
</template>

<script>
export default {
    data() {
        return {
            beginNumber: 0,
            endNumber: 100,
            numberAmount: 1,
            tableData: []
        };
    },
    methods: {
        goBack() {
            this.$store.dispatch('updateCurrentTab', {
                tab: 1
            })
        },
        generateNewRandom() {
            if (this.beginNumber >= this.endNumber) {
                return this.$notify({
                    title: '生成失败',
                    message: '最小值必须比最大值小。',
                    type: 'warning'
                });
            }
            const time = new Date();
            for (let i = 0; i < this.numberAmount; i++) {
                this.tableData.push(new Object({
                    id: this.tableData.length + 1,
                    genTime: `${time.toLocaleDateString()} ${time.toLocaleTimeString()}`,
                    random: Math.floor(Math.random() * (this.endNumber - this.beginNumber + 1)) + this.beginNumber
                }));
            }
        },
        clearRandomHistory() {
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