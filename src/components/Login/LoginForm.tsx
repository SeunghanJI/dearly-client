'use client';

import { useCallback, useRef } from 'react';
import { useDispatch } from 'react-redux';
import Button, { BUTTON_THEME } from '@/components/common/Button';
import Input from '@/components/common/Input';
import strings from '@/constants/strings';
import axios, { setAccessToken } from '@/lib/axios';
import getErrorMessage from '@/lib/get-error-message';
import { setLoading } from '@/store/ui.store';
import { setUser } from '@/store/user.store';

interface LoginFormProps {
  successCallback: () => void;
}

const LoginForm = ({ successCallback }: LoginFormProps) => {
  const dispatch = useDispatch();

  const idRef = useRef<HTMLInputElement | null>(null);
  const passwordRef = useRef<HTMLInputElement | null>(null);

  const onSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const id = idRef.current?.value ?? '';
      const password = passwordRef.current?.value ?? '';

      if (!id || !password) {
        return;
      }

      dispatch(setLoading(true));

      try {
        const response = await axios.post('/api/auth/login', {
          id,
          password,
        });

        const payload = response.data?.data;

        if (payload?.accessToken) {
          setAccessToken(payload.accessToken);
        }

        dispatch(
          setUser({
            email: payload?.email ?? '',
            nickName: payload?.nickname ?? '',
            accessToken: payload?.accessToken ?? '',
            profileImage: payload?.profileImage ?? '',
            isAdmin: !!payload?.isAdmin,
          }),
        );

        successCallback();
      } catch (error: any) {
        alert(getErrorMessage(error));
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, successCallback],
  );

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-[30vw] text-center max-[479px]:w-full"
    >
      <label className="my-4 block text-left">{strings.auth.id}</label>
      <Input ref={idRef} type="text" />

      <label className="my-4 block text-left">{strings.auth.password}</label>
      <Input
        ref={passwordRef}
        type="password"
        autoComplete="current-password"
      />

      <Button
        type="submit"
        theme={BUTTON_THEME.PRIMARY}
        className="mx-auto my-8 h-14 w-full text-[1.2rem]"
      >
        {strings.auth.login}
      </Button>
    </form>
  );
};

export default LoginForm;
