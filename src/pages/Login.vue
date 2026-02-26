<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-4">
        <div class="card p-4 shadow">
          <h3 class="text-center">Login</h3>
          <form @submit.prevent="handleLogin">
            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model="form.email" type="email" class="form-control" required>
            </div>
            <div class="mb-3">
              <label class="form-label">Password</label>
              <input v-model="form.password" type="password" class="form-control" required>
            </div>
            <button type="submit" class="btn btn-success w-100">Login</button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';
import { useAuth } from '../stores/auth';

const router = useRouter();
const { setToken } = useAuth();
const form = ref({ email: '', password: '' });

const handleLogin = async () => {
  try {
    const res = await axios.post('https://fitnessapi-jbr6.onrender.com/users/login', form.value);
    setToken(res.data.access);
    router.push('/workouts');
  } catch (err) {
    alert('Invalid credentials');
  }
};
</script>