'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-black/50 to-yellow-600 flex items-center justify-center relative overflow-hidden">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row">

          <div className="lg:w-1/2 bg-gradient-to-br from-yellow-700 to-yellow-500 p-8 lg:p-12 flex items-center justify-center relative overflow-hidden">

            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full"></div>
              <div className="absolute bottom-10 right-10 w-24 h-24 bg-yellow-400 rounded-full"></div>
              <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-400 rounded-full"></div>
            </div>
            
           
            <div className="relative z-10 text-center">
              <div className="mb-8">
                <div className="w-48 h-48 mx-auto bg-yellow-700/50  rounded-3xl relative flex items-center justify-center mb-6">
          
                  <div className="w-24 h-32 bg-gray-300 rounded-lg relative">
                    <div className="grid grid-cols-3 gap-1 p-2 h-full">
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                      <div className="bg-white rounded-sm"></div>
                    </div>
                  </div>
                  
           
                  <div className="absolute -bottom-4 -right-8">
                    <div className="w-12 h-12 bg-yellow-400 rounded-full mb-2 mx-auto"></div>
                    <div className="w-16 h-20 bg-yellow-400 rounded-t-lg relative">
                      <div className="w-12 h-12 bg-black rounded-b-lg absolute bottom-1 left-1/2 transform -translate-x-1/2"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                Bem-vindo de volta!
              </h2>
              <p className="text-white text-lg">
                Acesse sua conta no <span className="text-black font-semibold">Orvall</span>
              </p>
            </div>
          </div>

      
          <div className="lg:w-1/2 p-8 lg:p-12">
            <div className="max-w-md mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-3xl lg:text-4xl font-bold text-black mb-2">LOGIN</h1>
                <p className="text-gray-600">Entre com suas credenciais</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-black mb-2">
                    Username
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="@mail.com"
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 text-black placeholder-gray-400"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-black mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="password"
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-200 text-black placeholder-gray-400"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleChange}
                      className="w-4 h-4 text-yellow-400 bg-gray-100 border-gray-300 rounded focus:ring-yellow-400 focus:ring-2"
                    />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <Link href="/forgot-password" className="text-sm text-yellow-500 hover:text-yellow-600 transition-colors duration-200">
                    Esqueceu a Senha?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Entrar
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-600 mb-4">
                  Não Tem Uma Conta?{' '}
                  <Link href="/register" className="text-yellow-500 hover:text-yellow-600 font-semibold transition-colors duration-200">
                    Inscrever-se
                  </Link>
                </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
