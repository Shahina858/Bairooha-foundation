
'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, X, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface Message {
  sender: 'user' | 'admin';
  text: string;
}

export function AdminChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'admin', text: "Hello! How can I help you today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const pathname = usePathname();

  useEffect(() => {
    const checkUserStatus = () => {
        const userIsAdmin = localStorage.getItem('isLoggedIn') === 'true' && localStorage.getItem('userType') === 'admin';
        setIsAdmin(userIsAdmin);
    };

    checkUserStatus();

    window.addEventListener('storage', checkUserStatus);

    return () => {
      window.removeEventListener('storage', checkUserStatus);
    };
  }, [pathname]);

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const userMessage: Message = { sender: 'user', text: inputValue };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue('');

    // Mock admin response
    setTimeout(() => {
      const adminResponse: Message = { sender: 'admin', text: "Thank you for your suggestion! We've received your feedback and will review it shortly." };
      setMessages([...newMessages, adminResponse]);
    }, 1500);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!isAdmin) {
    return null;
  }

  return (
    <>
      {/* Chat Bubble Trigger */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="icon"
          className="rounded-full h-16 w-16 bg-primary hover:bg-primary/90 shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-8 w-8" /> : <Bot className="h-8 w-8" />}
          <span className="sr-only">Toggle Chat</span>
        </Button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-full max-w-sm">
            <Card className="flex flex-col h-[500px] shadow-2xl rounded-xl">
              <CardHeader>
                <CardTitle className="text-xl mx-auto">Admin Support</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-hidden p-0">
                <ScrollArea className="h-full p-6">
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div
                        key={index}
                        className={cn(
                          'flex items-end gap-2',
                          message.sender === 'user' ? 'justify-end' : 'justify-start'
                        )}
                      >
                        {message.sender === 'admin' && (
                            <Avatar className='h-8 w-8'>
                                <AvatarFallback><Bot className="h-4 w-4"/></AvatarFallback>
                            </Avatar>
                        )}
                        <div
                          className={cn(
                            'rounded-lg px-4 py-2 max-w-[80%] break-words',
                            message.sender === 'user'
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted'
                          )}
                        >
                          {message.text}
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="p-4 border-t">
                <div className="flex w-full items-center space-x-2">
                    <Input
                    id="message"
                    placeholder="Type your message..."
                    className="flex-1"
                    autoComplete="off"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    />
                    <Button type="submit" size="icon" onClick={handleSendMessage} disabled={!inputValue.trim()}>
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Send</span>
                    </Button>
                </div>
              </CardFooter>
            </Card>
        </div>
      )}
    </>
  );
}
