import React from "react";
import ChatBot from "react-chatbotify";

const MyChatBot = () => {
	const formRef = React.useRef({});

	// Helper para actualizar el formulario
	const updateForm = (patch) => {
		Object.assign(formRef.current, patch);
	};

	const formStyle = {
		color: "black",
		marginTop: 10,
		marginLeft: 20,
		border: "1px solid #491d8d",
		padding: 10,
		borderRadius: 5,
		maxWidth: 300
	}

	const flow = {
		start: {
			message: "¡Bienvenido al Sistema de Matrícula Universitaria! 🎓 Estoy aquí para ayudarte. ¿Cuál es tu nombre completo?",
			function: (params) => updateForm({ nombre: params.userInput }),
			path: "ask_id"
		},
		ask_id: {
			message: (params) => `Hola ${params.userInput}! 👋 Por favor, ingresa tu número de identificación o cédula:`,
			function: (params) => updateForm({ identificacion: params.userInput }),
			path: "ask_program"
		},
		ask_program: {
			message: "¿En qué programa académico estás interesado en matricularte?",
			options: ["Ingeniería de Sistemas", "Administración de Empresas", "Medicina", "Derecho", "Psicología", "Arquitectura"],
			chatDisabled: true,
			function: (params) => updateForm({ programa: params.userInput }),
			path: "ask_semester"
		},
		ask_semester: {
			message: "¿A qué semestre vas a ingresar?",
			options: ["1er Semestre (Nuevo Ingreso)", "2do Semestre", "3er Semestre", "4to Semestre o superior"],
			chatDisabled: true,
			function: (params) => updateForm({ semestre: params.userInput }),
			path: "ask_modality"
		},
		ask_modality: {
			message: "¿Qué modalidad de estudio prefieres?",
			options: ["Presencial", "Virtual", "Híbrida"],
			chatDisabled: true,
			function: (params) => updateForm({ modalidad: params.userInput }),
			path: "ask_schedule"
		},
		ask_schedule: {
			message: "¿En qué jornada te gustaría estudiar?",
			options: ["Diurna (Mañana)", "Nocturna", "Fin de Semana"],
			chatDisabled: true,
			function: (params) => updateForm({ jornada: params.userInput }),
			path: "ask_subjects"
		},
		ask_subjects: {
			message: "¿Aproximadamente cuántas materias planeas inscribir este semestre?",
			function: (params) => updateForm({ num_materias: params.userInput }),
			path: "ask_payment"
		},
		ask_payment: {
			message: "¿Cómo planeas realizar el pago de tu matrícula?",
			options: ["Pago de Contado", "Financiación Semestral", "Beca/Crédito Educativo", "Patrocinio Empresarial"],
			chatDisabled: true,
			function: (params) => updateForm({ metodo_pago: params.userInput }),
			path: "ask_email"
		},
		ask_email: {
			message: "Por favor, proporciona tu correo electrónico para enviarte la confirmación:",
			function: (params) => updateForm({ email: params.userInput }),
			path: "ask_phone"
		},
		ask_phone: {
			message: "Por último, ingresa tu número de teléfono de contacto:",
			function: (params) => updateForm({ telefono: params.userInput }),
			path: "summary"
		},
		summary: {
			message: "¡Perfecto! Aquí está el resumen de tu solicitud de matrícula:",
			component: () => {
				const form = formRef.current;
				return (
					<div style={formStyle}>
						<h3 style={{marginTop: 0, color: "#491d8d"}}>📋 Resumen de Matrícula</h3>
						<p><strong>Nombre:</strong> {form.nombre}</p>
						<p><strong>ID:</strong> {form.identificacion}</p>
						<p><strong>Programa:</strong> {form.programa}</p>
						<p><strong>Semestre:</strong> {form.semestre}</p>
						<p><strong>Modalidad:</strong> {form.modalidad}</p>
						<p><strong>Jornada:</strong> {form.jornada}</p>
						<p><strong>Materias a inscribir:</strong> {form.num_materias}</p>
						<p><strong>Método de pago:</strong> {form.metodo_pago}</p>
						<p><strong>Email:</strong> {form.email}</p>
						<p><strong>Teléfono:</strong> {form.telefono}</p>
					</div>
				);
			},
			options: ["Confirmar Matrícula", "Iniciar Nueva Solicitud"],
			chatDisabled: true,
			path: (params) => {
				if (params.userInput === "Confirmar Matrícula") {
					return "confirm";
				}
				return "start";
			}
		},
		confirm: {
			message: "✅ ¡Tu solicitud de matrícula ha sido registrada exitosamente! Recibirás un correo de confirmación en las próximas 24 horas con los pasos siguientes. ¿Necesitas ayuda con algo más?",
			options: ["Nueva Matrícula", "Consultar Estado", "Hablar con Asesor"],
			chatDisabled: true,
			path: (params) => {
				if (params.userInput === "Nueva Matrícula") {
					return "start";
				}
				return "end_chat";
			}
		},
		end_chat: {
			message: "Gracias por usar nuestro sistema. ¡Éxitos en tu vida universitaria! 🎓",
			chatDisabled: true,
			path: "start"
		}
	}

	return (
		<ChatBot 
			settings={{
				general: { 
					embedded: false,
				},
				chatHistory: {
					storageKey: "university_enrollment"
				},
				header: {
					title: "Asistente de Matrícula 🎓"
				},
				chatButton: {
					icon: "🎓"
				}
			}} 
			flow={flow}
		/>
	);
};

export default MyChatBot;