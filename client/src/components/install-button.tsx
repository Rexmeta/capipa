import { useState, useEffect } from "react";
import { Download, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function InstallButton() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // PWA가 이미 설치되었는지 확인
    const checkIfInstalled = () => {
      if (window.matchMedia('(display-mode: standalone)').matches) {
        setIsInstalled(true);
        return;
      }
      
      // iOS Safari용 체크
      if ((window.navigator as any).standalone === true) {
        setIsInstalled(true);
        return;
      }
    };

    checkIfInstalled();

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setIsInstallable(false);
      setDeferredPrompt(null);
      toast({
        title: "설치 완료!",
        description: "앱이 홈 화면에 추가되었습니다.",
      });
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [toast]);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // 수동 설치 안내
      toast({
        title: "홈 화면에 추가",
        description: "브라우저 메뉴에서 '홈 화면에 추가'를 선택해주세요.",
      });
      return;
    }

    try {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        toast({
          title: "설치 중...",
          description: "앱을 홈 화면에 추가하고 있습니다.",
        });
      }
      
      setDeferredPrompt(null);
      setIsInstallable(false);
    } catch (error) {
      console.error('설치 중 오류 발생:', error);
      toast({
        title: "설치 실패",
        description: "앱 설치 중 문제가 발생했습니다.",
        variant: "destructive",
      });
    }
  };

  // 이미 설치된 경우 버튼을 표시하지 않음
  if (isInstalled) {
    return null;
  }

  // 설치 가능하지 않은 경우 iOS나 다른 브라우저용 안내 버튼
  if (!isInstallable) {
    // iOS Safari인지 확인
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    
    if (isIOS && isSafari) {
      return (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            toast({
              title: "홈 화면에 추가하기",
              description: "Safari에서 공유 버튼 → '홈 화면에 추가'를 선택해주세요.",
            });
          }}
          className="h-9 px-3"
          data-testid="button-install-ios"
        >
          <Smartphone className="h-4 w-4 mr-2" />
          <span className="hidden sm:inline">앱 설치</span>
        </Button>
      );
    }

    return null;
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleInstallClick}
      className="h-9 px-3"
      data-testid="button-install-app"
    >
      <Download className="h-4 w-4 mr-2" />
      <span className="hidden sm:inline">앱 설치</span>
    </Button>
  );
}