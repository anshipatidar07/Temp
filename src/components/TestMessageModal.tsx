// wedworks-fe/src/components/TestMessageModal.tsx
import React, { useState, useEffect } from "react";
import { Session } from "next-auth";

interface Template {
  id: string;
  templateName: string;
  templateContent: string;
}

interface TestMessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  templates: Template[];
  eventId?: string;
  session: Session | null;
  isLoadingTemplates: boolean;
  subEvents?: any[]; // Added subEvents prop
}

const TestMessageModal: React.FC<TestMessageModalProps> = ({
  isOpen,
  onClose,
  templates,
  eventId,
  session,
  isLoadingTemplates,
  subEvents = [], // Default to empty array
}) => {
  const [testSelectedTemplateId, setTestSelectedTemplateId] = useState<string>("");
  const [testMessageContent, setTestMessageContent] = useState<string>("");
  const [testNumbersInput, setTestNumbersInput] = useState("");
  const [testChannels, setTestChannels] = useState({ whatsapp: true, sms: false });
  const [isSendingTest, setIsSendingTest] = useState(false);
  const [testSelectedSubEventId, setTestSelectedSubEventId] = useState<string>("");

  useEffect(() => {
    if (!isOpen) {
      // Reset state when modal closes
      setTestSelectedTemplateId("");
      setTestMessageContent("");
      setTestNumbersInput("");
      setTestChannels({ whatsapp: true, sms: false });
      setIsSendingTest(false);
      setTestSelectedSubEventId("");
    }
  }, [isOpen]);

  const handleSendTestMessage = async () => {
    if (!testMessageContent.trim()) {
      alert("Test message cannot be empty.");
      return;
    }
    if (!testNumbersInput.trim()) {
      alert("Please enter numbers for testing.");
      return;
    }

    if (testSelectedTemplateId === "static-subevent-template" && !testSelectedSubEventId) {
      alert("Please select a subevent for the test message.");
      return;
    }

    const numbers = testNumbersInput.split(",").map((n) => n.trim()).filter(Boolean);
    if (numbers.length === 0) {
      alert("No valid test numbers found.");
      return;
    }

    const types: ("sms" | "whatsapp")[] = [];
    if (testChannels.sms) types.push("sms");
    if (testChannels.whatsapp) types.push("whatsapp");
    if (types.length === 0) {
      alert("Please select at least one channel (SMS or WhatsApp) for testing.");
      return;
    }

    setIsSendingTest(true);
    try {
      // Personalize message for subevent if selected
      let personalizedMessage = testMessageContent;
      if (testSelectedTemplateId === "static-subevent-template") {
        const subEvent = subEvents.find((se) => se.id === testSelectedSubEventId);
        if (subEvent) {
          personalizedMessage = personalizedMessage
            .replace("{{subevent_name}}", subEvent.name || "")
            .replace("{{date}}", subEvent.date ? new Date(subEvent.date).toLocaleDateString() : "")
            .replace("{{venue}}", subEvent.venue || "")
            .replace("{{time}}", subEvent.time || "")
            .replace("{{dress_code}}", subEvent.dressCode || "");
        }
      }

      // Note: {{guest_name}} will still be a placeholder in test messages unless we want to mock it
      personalizedMessage = personalizedMessage.replace("{{guest_name}}", "Guest (Test)");

      for (const type of types) {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/message/send`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${session?.accessToken}`,
            },
            body: JSON.stringify({
              recipients: numbers,
              message: personalizedMessage,
              type,
              templateId: testSelectedTemplateId,
              eventId,
              isFamilyBased: false, // Test messages are always individual
            }),
          }
        );
        const data = await res.json();
        if (!data.success) throw new Error(data.error || `Failed to send ${type} test message`);
      }
      alert("Test messages sent successfully!");
      // Optionally clear content or selected template after test send
      // setTestMessageContent("");
      // setTestSelectedTemplateId("");
      // setTestNumbersInput(""); // Keep numbers for easy re-testing
    } catch (err: any) {
      console.error("Error sending test messages:", err);
      alert("Failed to send test messages: " + err.message);
    } finally {
      setIsSendingTest(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md mx-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Test Message</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            &times;
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <label htmlFor="test-modal-template-select" className="block text-sm font-medium text-gray-700 mb-1">
              Select Template (Optional)
            </label>
            <select
              id="test-modal-template-select"
              value={testSelectedTemplateId}
              onChange={(e) => {
                const templateId = e.target.value;
                setTestSelectedTemplateId(templateId);
                const t = templates.find((t) => t.id === templateId);
                setTestMessageContent(t?.templateContent || "");
                if (templateId !== "static-subevent-template") {
                  setTestSelectedSubEventId("");
                }
              }}
              disabled={isLoadingTemplates || !eventId}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm disabled:bg-gray-100"
            >
              <option value="">
                {isLoadingTemplates
                  ? "Loading..."
                  : !eventId
                    ? "Select an event first"
                    : "Select a template"}
              </option>
              {templates.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.templateName}
                </option>
              ))}
            </select>

            {/* Subevent Dropdown for Test Modal */}
            {testSelectedTemplateId === "static-subevent-template" && (
              <div className="mt-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Select Subevent
                </label>
                <select
                  value={testSelectedSubEventId}
                  onChange={(e) => setTestSelectedSubEventId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-900 focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
                >
                  <option value="">Select a subevent...</option>
                  {subEvents.map((se) => (
                    <option key={se.id} value={se.id}>
                      {se.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <div>
            <label htmlFor="test-modal-message-content" className="block text-sm font-medium text-gray-700 mb-1">
              Message Content
            </label>
            <textarea
              id="test-modal-message-content"
              rows={5}
              placeholder="Type your test message here..."
              value={testMessageContent}
              onChange={(e) => setTestMessageContent(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="test-modal-phone-numbers" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Numbers (comma-separated, e.g., +919876543210)
            </label>
            <input
              id="test-modal-phone-numbers"
              type="text"
              value={testNumbersInput}
              onChange={(e) => setTestNumbersInput(e.target.value)}
              placeholder="+919876543210, +919988776655"
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500 sm:text-sm"
            />
          </div>
          <div>
            <h5 className="text-sm font-medium text-gray-700 mb-2">Channels</h5>
            <div className="flex space-x-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="test-modal-whatsapp"
                  checked={testChannels.whatsapp}
                  onChange={(e) =>
                    setTestChannels((prev) => ({ ...prev, whatsapp: e.target.checked }))
                  }
                  className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                />
                <span className="ml-2 text-gray-700">WhatsApp</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="test-modal-sms"
                  checked={testChannels.sms}
                  onChange={(e) =>
                    setTestChannels((prev) => ({ ...prev, sms: e.target.checked }))
                  }
                  className="h-4 w-4 text-pink-600 border-gray-300 rounded focus:ring-pink-500"
                />
                <span className="ml-2 text-gray-700">SMS</span>
              </label>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSendTestMessage}
            disabled={isSendingTest}
            className={`w-full px-6 py-3 border border-transparent rounded-lg shadow-sm font-medium text-white ${isSendingTest ? "bg-gray-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"
              } focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors`}
          >
            {isSendingTest ? "Sending Test..." : "Send Test Message"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestMessageModal;