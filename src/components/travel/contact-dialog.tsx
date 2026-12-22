import { useState } from 'react';
import { MessageCircle, Copy, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
export function ContactDialog({ open, onOpenChange, message = '' }: { open: boolean; onOpenChange: (open: boolean) => void; message?: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  async function copy() { try { await navigator.clipboard.writeText(message); setCopied(true); setCopyError(false); } catch { setCopyError(true); } }
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent className="contact-dialog"><div className="dialog-icon"><MessageCircle size={28} /></div><DialogTitle>Atendimento disponível em breve</DialogTitle><DialogDescription>Estamos preparando nosso canal oficial de WhatsApp. Nenhuma solicitação foi enviada e nenhuma passagem foi reservada.</DialogDescription>{message && <><p className="message-label">Sua mensagem está pronta para quando o atendimento estiver disponível:</p><pre className="message-preview">{message}</pre><Button variant="outline" onClick={copy}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Mensagem copiada' : 'Copiar mensagem'}</Button>{copyError && <p role="alert">Não foi possível copiar automaticamente. Selecione e copie o texto acima.</p>}</>}<Button className="btn-red" onClick={() => onOpenChange(false)}>Entendi</Button></DialogContent></Dialog>;
}
