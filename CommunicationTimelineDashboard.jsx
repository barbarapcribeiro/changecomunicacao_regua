import React, { useState } from 'react';
import { Calendar, MessageSquare, Users, Mail, Phone, CheckCircle, Clock, Target } from 'lucide-react';

export default function CommunicationTimelineDashboard() {
  const [completedWeeks, setCompletedWeeks] = useState(new Set());

  const toggleWeekCompletion = (weekId) => {
    setCompletedWeeks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(weekId)) {
        newSet.delete(weekId);
      } else {
        newSet.add(weekId);
      }
      return newSet;
    });
  };

  const weeks = [
    {
      id: 1,
      title: "Semanas 1 a 3 - Abertura da campanha e contextualização",
      color: "green",
      activities: [
        {
          id: "1-1",
          title: "Abertura oficial da campanha",
          description: "Apresentação da campanha \"Cobrança em Foco\" para o time comercial, explicando o porquê da mudança e o papel estratégico do time no relacionamento com o cliente.",
          channels: ["E-mail", "Conecta", "WhatsApp"],
          target: "Áreas impactadas + time comercial",
          icon: <Target className="h-5 w-5" />
        },
        {
          id: "1-2",
          title: "Reforço da importância do processo de cobrança e urgência de garantir o pagamento",
          description: "Mostra o que está sendo feito em cobrança, explica as novas regras/políticas, traz benefícios, impactos e destaca que queremos garantir previsibilidade e associação com o plano de incentivos.",
          channels: ["E-mail", "Conecta", "WhatsApp"],
          target: "Áreas impactadas + time comercial",
          icon: <MessageSquare className="h-5 w-5" />
        },
        {
          id: "1-3",
          title: "O seu papel na cobrança (time comercial)",
          description: "Explica para o time Comercial como eles devem atuar e podem apoiar a fazer acordos com os clientes para evitar seguir para negativação e protestos. Conta como eles também serão notificados durante o processo.",
          channels: ["E-mail", "Conecta", "WhatsApp"],
          target: "Time Comercial",
          icon: <Users className="h-5 w-5" />
        }
      ]
    },
    {
      id: 2,
      title: "Semanas 4 a 7 - Nova régua de mudança e automações - Como funcionará na prática",
      color: "blue",
      activities: [
        {
          id: "2-1",
          title: "Comunicações automatizadas",
          description: "Explica como funciona o envio automatizado via WhatsApp antes e depois do vencimento, garantindo clareza e evitando ruídos.",
          channels: ["E-mail", "Conecta", "WhatsApp", "Reuniões de engajamento (backoffice)", "Participação Governança Comercial do time do projeto"],
          target: "Áreas impactadas + time comercial",
          icon: <Phone className="h-5 w-5" />
        },
        {
          id: "2-2",
          title: "Informações para ajudar o meu cliente",
          description: "Instruções claras de onde o comercial pode acessar o boleto do cliente, ver o status, dashbords e como pode responder as mensagens e devolutivas.",
          channels: ["E-mail", "Conecta", "WhatsApp", "Participação Governança Comercial do time do projeto", "Participação em reuniões dos territórios com maior criticidade"],
          target: "Time Comercial",
          icon: <Users className="h-5 w-5" />
        }
      ]
    },
    {
      id: 3,
      title: "Semanas 8 a 12 - Aprendizagem e reforço de comunicação",
      color: "purple",
      activities: [
        {
          id: "3-1",
          title: "Treinamentos",
          description: "Treina e reforça as mudanças para todos os times impactados. A aprendizagem aqui será em sessões online, pílulas pelos canais de comunicação e disponibilização de material no sharepoint para consultas e links rápidos. Os temas desenhados serão: Tema 1: Nova Régua – Execução, monitoramento, impactos e Oportunidades - Público: Comercial e times impactados; Tema 2: Ferramentas Digitais e Dashboards - Público: Comercial e times impactados; Tema 3: Sustentação e tira dúvidas com casos reais - Público: Comercial; Tema 4: Nova Régua - Impactos e Oportunidades, Novos Processos e Fluxos e Gestão de Exceções - Público: Time C&C e Jurídico; Tema 5: Reciclagem Digital, 2R e outros sistemas - Público: Time C&C; Tema 6: App Jurídico - Treinamento Técnico Público: Jurídico e escritórios; Tema 7: Monitoramento do robô – ajustes e melhorias (TI para time de crédito).",
          channels: ["Reuniões online e gravadas", "E-mail", "WhatsApp", "Conecta", "Sharepoint"],
          target: "Times impactados",
          icon: <Target className="h-5 w-5" />
        },
        {
          id: "3-2",
          title: "Comunicação de reforço",
          description: "Reforço das novas entregas do projeto e dos temas críticos analisados pelo time de monitoramento.",
          channels: ["Reuniões", "E-mail", "Conecta", "WhatsApp"],
          target: "Times impactados",
          icon: <MessageSquare className="h-5 w-5" />
        },
        {
          id: "3-3",
          title: "Fechamento do ciclo de campanha",
          description: "Mensagem de encerramento reconhecendo o papel do comercial, destacando os ganhos da nova cobrança e reforçando o compromisso com um relacionamento saudável com o cliente.",
          channels: ["Reuniões online e gravadas", "E-mail", "WhatsApp", "Conecta", "Sharepoint"],
          target: "Times impactados",
          icon: <CheckCircle className="h-5 w-5" />
        }
      ]
    }
  ];

  const getColorClasses = (color, isCompleted = false) => {
    const opacity = isCompleted ? 'opacity-60' : '';
    const baseClasses = {
      green: `bg-green-500 border-green-500 text-green-500 ${opacity}`,
      blue: `bg-blue-500 border-blue-500 text-blue-500 ${opacity}`,
      purple: `bg-purple-500 border-purple-500 text-purple-500 ${opacity}`,
      orange: `bg-orange-500 border-orange-500 text-orange-500 ${opacity}`
    };
    return baseClasses[color];
  };

  const getBackgroundClasses = (color, isCompleted = false) => {
    const opacity = isCompleted ? 'opacity-60' : '';
    const baseClasses = {
      green: `bg-green-50 border-green-200 ${opacity}`,
      blue: `bg-blue-50 border-blue-200 ${opacity}`,
      purple: `bg-purple-50 border-purple-200 ${opacity}`,
      orange: `bg-orange-50 border-orange-200 ${opacity}`
    };
    return baseClasses[color];
  };

  const getTextClasses = (color, isCompleted = false) => {
    const opacity = isCompleted ? 'opacity-60' : '';
    const baseClasses = {
      green: `text-green-800 ${opacity}`,
      blue: `text-blue-800 ${opacity}`,
      purple: `text-purple-800 ${opacity}`,
      orange: `text-orange-800 ${opacity}`
    };
    return baseClasses[color];
  };

  const completionPercentage = Math.round((completedWeeks.size / weeks.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-green-700 mb-2 flex items-center">
                <Calendar className="mr-3" />
                Linha do Tempo - Estratégia de Comunicação, Engajamento e Aprendizagem
              </h1>
              <p className="text-gray-600 text-lg">
                "Da Flexibilidade à Eficiência: Construindo uma Cobrança Mais Justa e Transparente"
              </p>
            </div>
            <div className="text-right">
              <div className="bg-green-100 rounded-lg p-4">
                <p className="text-sm font-medium text-green-600">Progresso da Campanha</p>
                <p className="text-3xl font-bold text-green-700">{completionPercentage}%</p>
                <p className="text-sm text-green-600">{completedWeeks.size}/{weeks.length} etapas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Narrativa Central */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">🎯 Narrativa Central</h2>
          <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border-l-4 border-green-500">
            <p className="text-lg font-medium text-gray-800 mb-2">
              "Da Flexibilidade à Eficiência: Construindo uma Cobrança Mais Justa e Transparente"
            </p>
            <p className="text-gray-700">
              Esta campanha tem como objetivo comunicar as mudanças da nova régua de cobrança de forma gradual e didática, 
              garantindo que todos os stakeholders compreendam os benefícios e saibam como atuar no novo modelo.
            </p>
          </div>
        </div>

        {/* Quadro de Preparação */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
            <Target className="mr-2" />
            Preparação - Atividades Prévias
          </h2>
          
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-400">
              <h3 className="font-semibold text-gray-800 mb-2">1. Alinhamento com a Diretoria Comercial e líderes backoffice</h3>
              <p className="text-gray-700 text-sm mb-2">Alinhamento com a Diretoria Comercial e líderes backoffice sobre os planos de implementação e Change pelo time de Transformação</p>
              <p className="text-xs text-gray-600"><strong>Responsável:</strong> Time de Transformação</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-400">
              <h3 className="font-semibold text-gray-800 mb-2">2. Socialização do cronograma e estratégia</h3>
              <p className="text-gray-700 text-sm mb-2">Socialização do cronograma e estratégia de implementação com BLT pelo Time de Transformação + Líder C&C</p>
              <p className="text-xs text-gray-600"><strong>Responsável:</strong> Time de Transformação + Líder C&C</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-400">
              <h3 className="font-semibold text-gray-800 mb-2">3. Kick Off do projeto</h3>
              <p className="text-gray-700 text-sm mb-2">Reunião com Backoffice e inclusão do tema nas reuniões de Business Update e Regionais Comerciais sobre as novas regras, processos e Call to Action (Público: Líderes, GRs e GTs)</p>
              <p className="text-xs text-gray-600"><strong>Responsável:</strong> Time de Transformação</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-400">
              <h3 className="font-semibold text-gray-800 mb-2">4. Parametrização com TI</h3>
              <p className="text-gray-700 text-sm mb-2">Parametrização com TI as mensagens de comunicação automáticas (teams, email e Whatsapp) para RTVs e GTs que irão junto com as notificações do Robô - foco em alertar o RTV cliente a cliente e ao GT sobre os clientes do território em cada etapa da régua (regras atuais e na mudanças das regras)</p>
              <p className="text-xs text-gray-600"><strong>Responsável:</strong> TI + Time de Transformação</p>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-gray-400">
              <h3 className="font-semibold text-gray-800 mb-2">5. Criação de Sharepoint</h3>
              <p className="text-gray-700 text-sm mb-2">Criação de um Sharepoint onde centralizaremos as informações, FAQ, Contatos, Links Rápidos, Regras e políticas e treinamentos</p>
              <p className="text-xs text-gray-600"><strong>Responsável:</strong> Time de Transformação</p>
            </div>
          </div>
        </div>

        {/* Timeline Principal */}
        <div className="relative">
          {/* Linha vertical principal */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-300"></div>
          
          {weeks.map((week, index) => {
            const isCompleted = completedWeeks.has(week.id);
            const isLast = index === weeks.length - 1;
            
            return (
              <div key={week.id} className="relative mb-12">
                {/* Círculo da timeline */}
                <div 
                  className={`absolute left-4 w-8 h-8 rounded-full border-4 bg-white flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 ${getColorClasses(week.color, isCompleted)}`}
                  onClick={() => toggleWeekCompletion(week.id)}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4 text-white" />
                  ) : (
                    <span className="text-white font-bold text-xs">{week.id}</span>
                  )}
                </div>

                {/* Card da semana */}
                <div className={`ml-20 ${isCompleted ? 'opacity-75' : ''}`}>
                  <div className={`bg-white rounded-lg shadow-sm border-2 ${getBackgroundClasses(week.color, isCompleted)} transition-all duration-200`}>
                    {/* Header da semana */}
                    <div className={`p-4 border-b ${getBackgroundClasses(week.color, isCompleted)}`}>
                      <div className="flex items-center justify-between">
                        <h3 className={`text-xl font-bold ${getTextClasses(week.color, isCompleted)} ${isCompleted ? 'line-through' : ''}`}>
                          {week.title}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <Clock className={`h-5 w-5 ${getTextClasses(week.color, isCompleted)}`} />
                          <span className={`text-sm font-medium ${getTextClasses(week.color, isCompleted)}`}>
                            Etapa {week.id} ({week.id === 2 ? '4 semanas' : week.id === 3 ? '5 semanas' : '3 semanas'})
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Atividades da semana */}
                    <div className="p-6">
                      <div className="space-y-6">
                        {week.activities.map((activity, actIndex) => (
                          <div key={activity.id} className="relative">
                            {/* Linha conectora entre atividades */}
                            {actIndex < week.activities.length - 1 && (
                              <div className="absolute left-6 top-12 bottom-0 w-px bg-gray-200"></div>
                            )}
                            
                            <div className="flex items-start space-x-4">
                              {/* Ícone da atividade */}
                              <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${getColorClasses(week.color, isCompleted)} bg-opacity-10`}>
                                <div className={getTextClasses(week.color, isCompleted)}>
                                  {activity.icon}
                                </div>
                              </div>

                              {/* Conteúdo da atividade */}
                              <div className="flex-1">
                                <h4 className={`text-lg font-semibold mb-2 ${getTextClasses(week.color, isCompleted)}`}>
                                  {activity.title}
                                </h4>
                                <p className={`text-gray-700 mb-4 ${isCompleted ? 'opacity-60' : ''}`}>
                                  {activity.description}
                                </p>

                                {/* Informações adicionais */}
                                <div className="flex flex-wrap gap-4 text-sm">
                                  <div className="flex items-center space-x-2">
                                    <Users className={`h-4 w-4 ${getTextClasses(week.color, isCompleted)}`} />
                                    <span className={`font-medium ${getTextClasses(week.color, isCompleted)}`}>
                                      Público: {activity.target}
                                    </span>
                                  </div>
                                  <div className="flex items-center space-x-2">
                                    <Mail className={`h-4 w-4 ${getTextClasses(week.color, isCompleted)}`} />
                                    <span className={`font-medium ${getTextClasses(week.color, isCompleted)}`}>
                                      Canais: {activity.channels.join(' + ')}
                                    </span>
                                  </div>
                                </div>

                                {/* Tags dos canais */}
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {activity.channels.map((channel, chIndex) => (
                                    <span 
                                      key={chIndex}
                                      className={`px-3 py-1 rounded-full text-xs font-medium ${getBackgroundClasses(week.color, isCompleted)} ${getTextClasses(week.color, isCompleted)}`}
                                    >
                                      {channel}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Conectores entre semanas */}
                {!isLast && (
                  <div className="absolute left-8 -bottom-6 w-1 h-6 bg-gray-300"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Resumo final */}
        <div className="bg-white rounded-lg shadow-sm p-6 mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Resumo da Estratégia</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
              <h3 className="font-semibold text-green-800 mb-2">Objetivo Principal</h3>
              <p className="text-green-700 text-sm">
                Comunicar as mudanças da nova régua de cobrança de forma gradual e didática
              </p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
              <h3 className="font-semibold text-blue-800 mb-2">Público-Alvo</h3>
              <p className="text-blue-700 text-sm">
                Time comercial, áreas de cobrança e crédito, e times jurídicos
              </p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-500">
              <h3 className="font-semibold text-purple-800 mb-2">Canais Principais</h3>
              <p className="text-purple-700 text-sm">
                E-mail, WhatsApp/Conecta, reuniões e SharePoint
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
