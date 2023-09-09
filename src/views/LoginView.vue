<template>
    <div id="component-login">
        <el-card class="box-card">
            <p class="title">登录</p>
            <el-form status-icon ref="ruleForm" label-width="50px">
                <el-form-item label="账号" prop="account">
                    <el-input type="text" v-model="account" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="密码" prop="password">
                    <el-input type="password" v-model="password" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="loginCheck()">登录</el-button>
                </el-form-item>
            </el-form>
        </el-card>
    </div>
</template>

<script>
export default {
    data() {
        return {
            account: '',
            password: ''
        };
    },
    methods: {
        loginCheck() {
            const account = 'admin';
            const password = '123';
            if (this.account != account || this.password != password) {
                return this.loginFailFeedback();
            } else {
                localStorage.setItem('loged', true);
                this.$router.push({
                    path: '/main'
                })
                location.reload();
                return this.loginSuccessFeedback();
            }
        },
        loginSuccessFeedback() {
            this.$notify({
                title: '登录成功',
                message: '您已成功登录 admin 账号。',
                type: 'success'
            });
        },
        loginFailFeedback() {
            this.$notify({
                title: '登陆失败',
                message: '账号不存在或密码不匹配。',
                type: 'error'
            });
        }
    }
}
</script>

<style scoped>
#component-login {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    background-image: url(https://oss.coinaqrs.com/ffxiv/image/website/radz_at_han_background.jpg);
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: cover;
}

.text {
    font-size: 14px;
}

.item {
    padding: 18px 0;
}

.box-card {
    width: 480px;
}

.title {
    margin: 1rem;
    margin-bottom: 1rem;
    font-size: 2rem;
    font-weight: bold;
}
</style>